//// Animator -- an application for program-generated drawings.

import builtins
import data.{type Library}
import drawing
import editor
import errors
import gleam/float
import gleam/int
import gleam/list
import gleam/option.{type Option, None, Some}
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = ""

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const starter_template = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // Saved drawings and active drawing name.
    library: Library,
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    // Parse or evaluation error message, if any.
    error: Option(String),
    // Value passed to draw(shape_slider).
    shape_slider: Int,
    // Playback speed multiplier (1.0 is normal speed).
    speed: Float,
    // Whether playback is currently paused.
    paused: Bool,
    // Rainbow gradient & neon glow settings.
    rainbow_mode: Bool,
    rainbow_cycle_rate: Float,
    hue_shift: Bool,
    neon_glow: Bool,
  )
}

pub type Msg {
  SetCode(String)
  SelectDrawing(String)
  SetShapeSlider(Int)
  SetSpeed(Float)
  ResetClock
  TogglePlay
  ToggleRainbowMode(Bool)
  SetRainbowCycleRate(Float)
  ToggleHueShift(Bool)
  ToggleNeonGlow(Bool)

  // Layout controls
  ToggleCode
}

// ── Init ───────────────────────────────────────────────────────────────────────

const default_shape_slider = 10

const default_speed = 1.0

const default_rainbow_cycle_rate = 0.6

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let library = data.load()
  let initial_source = data.active_source(library)
  #(
    Model(
      library: library,
      source: initial_source,
      code_open: True,
      error: None,
      shape_slider: default_shape_slider,
      speed: default_speed,
      paused: False,
      rainbow_mode: True,
      rainbow_cycle_rate: default_rainbow_cycle_rate,
      hue_shift: False,
      neon_glow: True,
    ),
    // Effects that happen automatically at the start go here.
    effect.batch([
      editor.mount(initial_source, SetCode),
      effect.from(fn(dispatch) {
        render.set_speed(default_speed)
        render.set_rainbow_mode(True)
        render.set_rainbow_cycle_rate(default_rainbow_cycle_rate)
        render.set_hue_shift(False)
        render.set_neon_glow(True)
        dispatch(SetCode(initial_source))
      }),
    ]),
  )
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// Evaluate the model's current source with its shape_slider, updating the
// error state and pushing rendered paths to the canvas on success.
fn evaluate_and_draw(model: Model, reset_clock: Bool) -> #(Model, Effect(Msg)) {
  case run_source(model.shape_slider, model.source) {
    Ok(paths) -> {
      let render_paths =
        list.map(paths, fn(path) { render.render_path(path, "#89ddff") })
      #(
        Model(..model, error: None),
        effect.from(fn(_dispatch) {
          case reset_clock {
            True -> render.reset_clock()
            False -> Nil
          }
          render.set_drawing(render_paths)
        }),
      )
    }
    Error(msg) -> #(Model(..model, error: Some(msg)), effect.none())
  }
}

fn parse_float(s: String) -> Result(Float, Nil) {
  case float.parse(s) {
    Ok(f) -> Ok(f)
    Error(Nil) -> int.parse(s) |> result.map(int.to_float)
  }
}

// Switch the model to a new library state, mount its active source in the
// editor, evaluate/render it, and persist the library to localStorage.
fn activate_library(
  model: Model,
  next_library: Library,
) -> #(Model, Effect(Msg)) {
  let next_source = data.active_source(next_library)
  let #(next_model, draw_effect) =
    evaluate_and_draw(
      Model(..model, library: next_library, source: next_source),
      True,
    )
  #(
    next_model,
    effect.batch([
      editor.mount(next_source, SetCode),
      draw_effect,
      effect.from(fn(_dispatch) { data.save(next_library) }),
    ]),
  )
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, update the active drawing in the
    // library, persist to localStorage, and evaluate/render (or report errors).
    SetCode(text) -> {
      let next_library = data.update_active_source(model.library, text)
      let #(next_model, draw_effect) =
        evaluate_and_draw(
          Model(..model, library: next_library, source: text),
          True,
        )
      #(
        next_model,
        effect.batch([
          draw_effect,
          effect.from(fn(_dispatch) { data.save(next_library) }),
        ]),
      )
    }

    // Switch to an existing drawing, or prompt to create a new one when value is "".
    SelectDrawing(value) ->
      case value {
        "" -> {
          let name = string.trim(data.prompt_drawing_name())
          case name {
            "" -> #(model, effect.none())
            _ ->
              activate_library(
                model,
                data.create_drawing(model.library, name, starter_template),
              )
          }
        }
        name -> activate_library(model, data.select_drawing(model.library, name))
      }

    // Re-evaluate with the new shape_slider without resetting the clock or speed.
    SetShapeSlider(val) ->
      evaluate_and_draw(Model(..model, shape_slider: val), False)

    // Update playback speed without re-evaluating code or resetting the clock.
    SetSpeed(rate) -> #(
      Model(..model, speed: rate, paused: False),
      effect.from(fn(_dispatch) { render.set_speed(rate) }),
    )

    ResetClock -> #(
      model,
      effect.from(fn(_dispatch) { render.reset_clock() }),
    )

    TogglePlay -> {
      let next_paused = !model.paused
      let next_rate = case next_paused {
        True -> 0.0
        False -> model.speed
      }
      #(
        Model(..model, paused: next_paused),
        effect.from(fn(_dispatch) { render.set_speed(next_rate) }),
      )
    }

    ToggleRainbowMode(enabled) -> #(
      Model(..model, rainbow_mode: enabled),
      effect.from(fn(_dispatch) { render.set_rainbow_mode(enabled) }),
    )

    SetRainbowCycleRate(cycle_rate) -> #(
      Model(..model, rainbow_cycle_rate: cycle_rate),
      effect.from(fn(_dispatch) { render.set_rainbow_cycle_rate(cycle_rate) }),
    )

    ToggleHueShift(enabled) -> #(
      Model(..model, hue_shift: enabled),
      effect.from(fn(_dispatch) { render.set_hue_shift(enabled) }),
    )

    ToggleNeonGlow(enabled) -> #(
      Model(..model, neon_glow: enabled),
      effect.from(fn(_dispatch) { render.set_neon_glow(enabled) }),
    )
  }
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    html.div(
      [
        attr.styles([
          #("flex", "1"),
          #("min-width", "0"),
          #("display", "flex"),
          #("flex-direction", "column"),
        ]),
      ],
      [
        view_anim(model),
        view_controls(model),
      ],
    ),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  let play_label = case model.paused {
    True -> "Play"
    False -> "Pause"
  }
  html.div(
    [
      attr.styles([
        #("display", "flex"),
        #("flex-wrap", "wrap"),
        #("align-items", "center"),
        #("gap", "16px"),
        #("padding", "10px 16px"),
        #("background", "#1a1a3e"),
        #("border-top", "1px solid #3a3a5e"),
      ]),
    ],
    [
      view_drawing_select(model),
      html.label(
        [
          attr.styles([
            #("display", "inline-flex"),
            #("align-items", "center"),
            #("gap", "8px"),
          ]),
        ],
        [
          html.text("Shape: " <> int.to_string(model.shape_slider)),
          html.input([
            attr.type_("range"),
            attr.attribute("data-test-id", "shape-slider"),
            attr.min("0"),
            attr.max("100"),
            attr.step("1"),
            attr.value(int.to_string(model.shape_slider)),
            event.on_input(fn(s) {
              SetShapeSlider(result.unwrap(int.parse(s), model.shape_slider))
            }),
          ]),
        ],
      ),
      html.label(
        [
          attr.styles([
            #("display", "inline-flex"),
            #("align-items", "center"),
            #("gap", "8px"),
          ]),
        ],
        [
          html.text("Speed: " <> float.to_string(model.speed) <> "x"),
          html.input([
            attr.type_("range"),
            attr.attribute("data-test-id", "speed-slider"),
            attr.min("-2.0"),
            attr.max("3.0"),
            attr.step("0.1"),
            attr.value(float.to_string(model.speed)),
            event.on_input(fn(s) {
              SetSpeed(result.unwrap(parse_float(s), model.speed))
            }),
          ]),
        ],
      ),
      html.button([attr.class("icon-btn"), event.on_click(TogglePlay)], [
        html.text(play_label),
      ]),
      html.button([attr.class("icon-btn"), event.on_click(ResetClock)], [
        html.text("Reset"),
      ]),
      view_checkbox("Rainbow", model.rainbow_mode, ToggleRainbowMode),
      html.label(
        [
          attr.styles([
            #("display", "inline-flex"),
            #("align-items", "center"),
            #("gap", "8px"),
          ]),
        ],
        [
          html.text("Cycle: " <> float.to_string(model.rainbow_cycle_rate)),
          html.input([
            attr.type_("range"),
            attr.min("0.1"),
            attr.max("3.0"),
            attr.step("0.1"),
            attr.value(float.to_string(model.rainbow_cycle_rate)),
            event.on_input(fn(s) {
              SetRainbowCycleRate(result.unwrap(
                parse_float(s),
                model.rainbow_cycle_rate,
              ))
            }),
          ]),
        ],
      ),
      view_checkbox("Hue Shift", model.hue_shift, ToggleHueShift),
      view_checkbox("Neon Glow", model.neon_glow, ToggleNeonGlow),
    ],
  )
}

fn view_checkbox(
  label: String,
  checked: Bool,
  on_toggle: fn(Bool) -> Msg,
) -> Element(Msg) {
  html.label(
    [
      attr.styles([
        #("display", "inline-flex"),
        #("align-items", "center"),
        #("gap", "6px"),
        #("cursor", "pointer"),
      ]),
    ],
    [
      html.input([
        attr.type_("checkbox"),
        attr.checked(checked),
        event.on_check(on_toggle),
      ]),
      html.text(label),
    ],
  )
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  let options =
    list.append(
      list.map(data.drawing_names(model.library), fn(name) {
        html.option(
          [attr.value(name), attr.selected(name == model.library.active)],
          name,
        )
      }),
      [html.option([attr.value("")], "New drawing")],
    )
  html.label(
    [
      attr.styles([
        #("display", "inline-flex"),
        #("align-items", "center"),
        #("gap", "8px"),
      ]),
    ],
    [
      html.text("Drawing:"),
      html.select(
        [
          attr.attribute("data-test-id", "drawing-select"),
          attr.value(model.library.active),
          event.on_input(SelectDrawing),
          attr.styles([
            #("background", "#2a2a4a"),
            #("color", "#d4c5a0"),
            #("border", "1px solid #4a4a8a"),
            #("border-radius", "4px"),
            #("padding", "4px 8px"),
          ]),
        ],
        options,
      ),
    ],
  )
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_error(model),
  ])
}

fn view_error(model: Model) -> Element(Msg) {
  case model.error {
    None -> element.none()
    Some(msg) ->
      html.pre(
        [
          attr.class("output"),
          attr.styles([
            #("position", "absolute"),
            #("bottom", "12px"),
            #("left", "12px"),
            #("right", "12px"),
            #("max-height", "40%"),
            #("background", "rgba(45, 16, 24, 0.92)"),
            #("border", "1px solid #a04050"),
            #("border-radius", "6px"),
            #("color", "#ffd0d0"),
            #("z-index", "10"),
          ]),
        ],
        [html.text(msg)],
      )
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
