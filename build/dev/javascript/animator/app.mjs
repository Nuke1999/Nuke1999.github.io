//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(library, source, code_open, error, shape_slider, speed, paused, rainbow_mode, rainbow_cycle_rate, hue_shift, neon_glow) {
    super();
    this.library = library;
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.paused = paused;
    this.rainbow_mode = rainbow_mode;
    this.rainbow_cycle_rate = rainbow_cycle_rate;
    this.hue_shift = hue_shift;
    this.neon_glow = neon_glow;
  }
}
export const Model$Model = (library, source, code_open, error, shape_slider, speed, paused, rainbow_mode, rainbow_cycle_rate, hue_shift, neon_glow) =>
  new Model(library,
  source,
  code_open,
  error,
  shape_slider,
  speed,
  paused,
  rainbow_mode,
  rainbow_cycle_rate,
  hue_shift,
  neon_glow);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$source = (value) => value.source;
export const Model$Model$1 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$4 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$6 = (value) => value.paused;
export const Model$Model$rainbow_mode = (value) => value.rainbow_mode;
export const Model$Model$7 = (value) => value.rainbow_mode;
export const Model$Model$rainbow_cycle_rate = (value) =>
  value.rainbow_cycle_rate;
export const Model$Model$8 = (value) => value.rainbow_cycle_rate;
export const Model$Model$hue_shift = (value) => value.hue_shift;
export const Model$Model$9 = (value) => value.hue_shift;
export const Model$Model$neon_glow = (value) => value.neon_glow;
export const Model$Model$10 = (value) => value.neon_glow;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class TogglePlay extends $CustomType {}
export const Msg$TogglePlay$const = new TogglePlay();
export const Msg$TogglePlay = () => Msg$TogglePlay$const;
export const Msg$isTogglePlay = (value) => value instanceof TogglePlay;

export class ToggleRainbowMode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ToggleRainbowMode = ($0) => new ToggleRainbowMode($0);
export const Msg$isToggleRainbowMode = (value) =>
  value instanceof ToggleRainbowMode;
export const Msg$ToggleRainbowMode$0 = (value) => value[0];

export class SetRainbowCycleRate extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetRainbowCycleRate = ($0) => new SetRainbowCycleRate($0);
export const Msg$isSetRainbowCycleRate = (value) =>
  value instanceof SetRainbowCycleRate;
export const Msg$SetRainbowCycleRate$0 = (value) => value[0];

export class ToggleHueShift extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ToggleHueShift = ($0) => new ToggleHueShift($0);
export const Msg$isToggleHueShift = (value) => value instanceof ToggleHueShift;
export const Msg$ToggleHueShift$0 = (value) => value[0];

export class ToggleNeonGlow extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$ToggleNeonGlow = ($0) => new ToggleNeonGlow($0);
export const Msg$isToggleNeonGlow = (value) => value instanceof ToggleNeonGlow;
export const Msg$ToggleNeonGlow$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const default_rainbow_cycle_rate = 0.6;

const default_speed = 1.0;

const default_shape_slider = 10;

const starter_template = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

export function init(_) {
  let library = $data.load();
  let initial_source = $data.active_source(library);
  return [
    new Model(
      library,
      initial_source,
      true,
      Option$None$const,
      default_shape_slider,
      default_speed,
      false,
      true,
      default_rainbow_cycle_rate,
      false,
      true,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(initial_source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from(
            (dispatch) => {
              $render.set_speed(default_speed);
              $render.set_rainbow_mode(true);
              $render.set_rainbow_cycle_rate(default_rainbow_cycle_rate);
              $render.set_hue_shift(false);
              $render.set_neon_glow(true);
              return dispatch(new SetCode(initial_source));
            },
          ),
          $List$Empty$const,
        ),
      ),
    ),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function evaluate_and_draw(model, reset_clock) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let render_paths = $list.map(
      paths,
      (path) => { return $render.render_path(path, "#89ddff"); },
    );
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        Option$None$const,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.from(
        (_) => {
          if (reset_clock) {
            $render.reset_clock();
          } else {
            undefined;
          }
          return $render.set_drawing(render_paths);
        },
      ),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        new Some(msg),
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.none(),
    ];
  }
}

function parse_float(s) {
  let $ = $float.parse(s);
  if ($ instanceof Ok) {
    return $;
  } else {
    let _pipe = $int.parse(s);
    return $result.map(_pipe, $int.to_float);
  }
}

function activate_library(model, next_library) {
  let next_source = $data.active_source(next_library);
  let $ = evaluate_and_draw(
    new Model(
      next_library,
      next_source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.paused,
      model.rainbow_mode,
      model.rainbow_cycle_rate,
      model.hue_shift,
      model.neon_glow,
    ),
    true,
  );
  let next_model = $[0];
  let draw_effect = $[1];
  return [
    next_model,
    $effect.batch(
      listPrepend(
        $editor.mount(next_source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          draw_effect,
          listPrepend(
            $effect.from((_) => { return $data.save(next_library); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let next_library = $data.update_active_source(model.library, text);
    let $ = evaluate_and_draw(
      new Model(
        next_library,
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      true,
    );
    let next_model = $[0];
    let draw_effect = $[1];
    return [
      next_model,
      $effect.batch(
        listPrepend(
          draw_effect,
          listPrepend(
            $effect.from((_) => { return $data.save(next_library); }),
            $List$Empty$const,
          ),
        ),
      ),
    ];
  } else if (msg instanceof SelectDrawing) {
    let value = msg[0];
    if (value === "") {
      let name = $string.trim($data.prompt_drawing_name());
      if (name === "") {
        return [model, $effect.none()];
      } else {
        return activate_library(
          model,
          $data.create_drawing(model.library, name, starter_template),
        );
      }
    } else {
      let name = value;
      return activate_library(model, $data.select_drawing(model.library, name));
    }
  } else if (msg instanceof SetShapeSlider) {
    let val = msg[0];
    return evaluate_and_draw(
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        val,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      false,
    );
  } else if (msg instanceof SetSpeed) {
    let rate = msg[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        rate,
        false,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof TogglePlay) {
    let next_paused = !model.paused;
    let _block;
    if (next_paused) {
      _block = 0.0;
    } else {
      _block = model.speed;
    }
    let next_rate = _block;
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        next_paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.from((_) => { return $render.set_speed(next_rate); }),
    ];
  } else if (msg instanceof ToggleRainbowMode) {
    let enabled = msg[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        enabled,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.from((_) => { return $render.set_rainbow_mode(enabled); }),
    ];
  } else if (msg instanceof SetRainbowCycleRate) {
    let cycle_rate = msg[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.from(
        (_) => { return $render.set_rainbow_cycle_rate(cycle_rate); },
      ),
    ];
  } else if (msg instanceof ToggleHueShift) {
    let enabled = msg[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        enabled,
        model.neon_glow,
      ),
      $effect.from((_) => { return $render.set_hue_shift(enabled); }),
    ];
  } else if (msg instanceof ToggleNeonGlow) {
    let enabled = msg[0];
    return [
      new Model(
        model.library,
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        enabled,
      ),
      $effect.from((_) => { return $render.set_neon_glow(enabled); }),
    ];
  } else {
    return [
      new Model(
        model.library,
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.paused,
        model.rainbow_mode,
        model.rainbow_cycle_rate,
        model.hue_shift,
        model.neon_glow,
      ),
      $effect.none(),
    ];
  }
}

function view_checkbox(label, checked, on_toggle) {
  return $html.label(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["display", "inline-flex"],
          listPrepend(
            ["align-items", "center"],
            listPrepend(
              ["gap", "6px"],
              listPrepend(["cursor", "pointer"], $List$Empty$const),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      $html.input(
        listPrepend(
          $attr.type_("checkbox"),
          listPrepend(
            $attr.checked(checked),
            listPrepend($event.on_check(on_toggle), $List$Empty$const),
          ),
        ),
      ),
      listPrepend($html.text(label), $List$Empty$const),
    ),
  );
}

function view_drawing_select(model) {
  let options = $list.append(
    $list.map(
      $data.drawing_names(model.library),
      (name) => {
        return $html.option(
          listPrepend(
            $attr.value(name),
            listPrepend(
              $attr.selected(name === model.library.active),
              $List$Empty$const,
            ),
          ),
          name,
        );
      },
    ),
    listPrepend(
      $html.option(
        listPrepend($attr.value(""), $List$Empty$const),
        "New drawing",
      ),
      $List$Empty$const,
    ),
  );
  return $html.label(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["display", "inline-flex"],
          listPrepend(
            ["align-items", "center"],
            listPrepend(["gap", "8px"], $List$Empty$const),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      $html.text("Drawing:"),
      listPrepend(
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $attr.value(model.library.active),
              listPrepend(
                $event.on_input((var0) => { return new SelectDrawing(var0); }),
                listPrepend(
                  $attr.styles(
                    listPrepend(
                      ["background", "#2a2a4a"],
                      listPrepend(
                        ["color", "#d4c5a0"],
                        listPrepend(
                          ["border", "1px solid #4a4a8a"],
                          listPrepend(
                            ["border-radius", "4px"],
                            listPrepend(
                              ["padding", "4px 8px"],
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          options,
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = "Play";
  } else {
    _block = "Pause";
  }
  let play_label = _block;
  return $html.div(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["display", "flex"],
          listPrepend(
            ["flex-wrap", "wrap"],
            listPrepend(
              ["align-items", "center"],
              listPrepend(
                ["gap", "16px"],
                listPrepend(
                  ["padding", "10px 16px"],
                  listPrepend(
                    ["background", "#1a1a3e"],
                    listPrepend(
                      ["border-top", "1px solid #3a3a5e"],
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        $html.label(
          listPrepend(
            $attr.styles(
              listPrepend(
                ["display", "inline-flex"],
                listPrepend(
                  ["align-items", "center"],
                  listPrepend(["gap", "8px"], $List$Empty$const),
                ),
              ),
            ),
            $List$Empty$const,
          ),
          listPrepend(
            $html.text("Shape: " + $int.to_string(model.shape_slider)),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.attribute("data-test-id", "shape-slider"),
                    listPrepend(
                      $attr.min("0"),
                      listPrepend(
                        $attr.max("100"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape_slider)),
                            listPrepend(
                              $event.on_input(
                                (s) => {
                                  return new SetShapeSlider(
                                    $result.unwrap(
                                      $int.parse(s),
                                      model.shape_slider,
                                    ),
                                  );
                                },
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        listPrepend(
          $html.label(
            listPrepend(
              $attr.styles(
                listPrepend(
                  ["display", "inline-flex"],
                  listPrepend(
                    ["align-items", "center"],
                    listPrepend(["gap", "8px"], $List$Empty$const),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
            listPrepend(
              $html.text(("Speed: " + $float.to_string(model.speed)) + "x"),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("data-test-id", "speed-slider"),
                      listPrepend(
                        $attr.min("-2.0"),
                        listPrepend(
                          $attr.max("3.0"),
                          listPrepend(
                            $attr.step("0.1"),
                            listPrepend(
                              $attr.value($float.to_string(model.speed)),
                              listPrepend(
                                $event.on_input(
                                  (s) => {
                                    return new SetSpeed(
                                      $result.unwrap(
                                        parse_float(s),
                                        model.speed,
                                      ),
                                    );
                                  },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $event.on_click(Msg$TogglePlay$const),
                  $List$Empty$const,
                ),
              ),
              listPrepend($html.text(play_label), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $event.on_click(Msg$ResetClock$const),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("Reset"), $List$Empty$const),
              ),
              listPrepend(
                view_checkbox(
                  "Rainbow",
                  model.rainbow_mode,
                  (var0) => { return new ToggleRainbowMode(var0); },
                ),
                listPrepend(
                  $html.label(
                    listPrepend(
                      $attr.styles(
                        listPrepend(
                          ["display", "inline-flex"],
                          listPrepend(
                            ["align-items", "center"],
                            listPrepend(["gap", "8px"], $List$Empty$const),
                          ),
                        ),
                      ),
                      $List$Empty$const,
                    ),
                    listPrepend(
                      $html.text(
                        "Cycle: " + $float.to_string(model.rainbow_cycle_rate),
                      ),
                      listPrepend(
                        $html.input(
                          listPrepend(
                            $attr.type_("range"),
                            listPrepend(
                              $attr.min("0.1"),
                              listPrepend(
                                $attr.max("3.0"),
                                listPrepend(
                                  $attr.step("0.1"),
                                  listPrepend(
                                    $attr.value(
                                      $float.to_string(model.rainbow_cycle_rate),
                                    ),
                                    listPrepend(
                                      $event.on_input(
                                        (s) => {
                                          return new SetRainbowCycleRate(
                                            $result.unwrap(
                                              parse_float(s),
                                              model.rainbow_cycle_rate,
                                            ),
                                          );
                                        },
                                      ),
                                      $List$Empty$const,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                  listPrepend(
                    view_checkbox(
                      "Hue Shift",
                      model.hue_shift,
                      (var0) => { return new ToggleHueShift(var0); },
                    ),
                    listPrepend(
                      view_checkbox(
                        "Neon Glow",
                        model.neon_glow,
                        (var0) => { return new ToggleNeonGlow(var0); },
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ instanceof Some) {
    let msg = $[0];
    return $html.pre(
      listPrepend(
        $attr.class$("output"),
        listPrepend(
          $attr.styles(
            listPrepend(
              ["position", "absolute"],
              listPrepend(
                ["bottom", "12px"],
                listPrepend(
                  ["left", "12px"],
                  listPrepend(
                    ["right", "12px"],
                    listPrepend(
                      ["max-height", "40%"],
                      listPrepend(
                        ["background", "rgba(45, 16, 24, 0.92)"],
                        listPrepend(
                          ["border", "1px solid #a04050"],
                          listPrepend(
                            ["border-radius", "6px"],
                            listPrepend(
                              ["color", "#ffd0d0"],
                              listPrepend(["z-index", "10"], $List$Empty$const),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(view_error(model), $List$Empty$const),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.styles(
              listPrepend(
                ["flex", "1"],
                listPrepend(
                  ["min-width", "0"],
                  listPrepend(
                    ["display", "flex"],
                    listPrepend(["flex-direction", "column"], $List$Empty$const),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
          listPrepend(
            view_anim(model),
            listPrepend(view_controls(model), $List$Empty$const),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      530,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15691,
        end: 15740,
        pattern_start: 15702,
        pattern_end: 15707
      }
    )
  }
  return undefined;
}
