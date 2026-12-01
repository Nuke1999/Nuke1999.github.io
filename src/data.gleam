//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.

import examples
import gleam/dict.{type Dict}
import gleam/dynamic/decode
import gleam/json
import gleam/list
import gleam/string

const storage_key = "animator_library"

pub type Library {
  Library(drawings: Dict(String, String), active: String)
}

/// Build the default library from `examples.all` with the first example active.
pub fn default_library() -> Library {
  let drawings = dict.from_list(examples.all)
  let active = case examples.all {
    [#(name, _), ..] -> name
    [] -> ""
  }
  Library(drawings:, active:)
}

/// Load the drawing library from localStorage, falling back to `default_library`
/// if storage is empty, unreadable, or invalid.
pub fn load() -> Library {
  case storage_get(storage_key) {
    Error(Nil) -> default_library()
    Ok(raw) ->
      case decode_library(raw) {
        Ok(lib) ->
          case dict.is_empty(lib.drawings), dict.has_key(lib.drawings, lib.active) {
            False, True -> lib
            _, _ -> default_library()
          }
        Error(_) -> default_library()
      }
  }
}

/// Persist the drawing library to localStorage.
pub fn save(library: Library) -> Nil {
  storage_set(storage_key, encode_library(library))
}

/// Return the source code of the currently active drawing.
pub fn active_source(library: Library) -> String {
  case dict.get(library.drawings, library.active) {
    Ok(source) -> source
    Error(Nil) -> ""
  }
}

/// Update the source code of the currently active drawing.
pub fn update_active_source(library: Library, source: String) -> Library {
  Library(
    ..library,
    drawings: dict.insert(library.drawings, library.active, source),
  )
}

/// Switch the active drawing to `name` if it exists in the library.
pub fn select_drawing(library: Library, name: String) -> Library {
  case dict.has_key(library.drawings, name) {
    True -> Library(..library, active: name)
    False -> library
  }
}

/// Add a new drawing (or select it if it already exists) and make it active.
pub fn create_drawing(
  library: Library,
  name: String,
  template: String,
) -> Library {
  let drawings = case dict.has_key(library.drawings, name) {
    True -> library.drawings
    False -> dict.insert(library.drawings, name, template)
  }
  Library(drawings:, active: name)
}

/// Sorted list of all drawing names in the library.
pub fn drawing_names(library: Library) -> List(String) {
  dict.keys(library.drawings) |> list.sort(string.compare)
}

fn encode_library(library: Library) -> String {
  json.object([
    #("active", json.string(library.active)),
    #("drawings", json.dict(library.drawings, fn(k) { k }, json.string)),
  ])
  |> json.to_string
}

fn decode_library(raw: String) -> Result(Library, json.DecodeError) {
  let decoder = {
    use active <- decode.field("active", decode.string)
    use drawings <- decode.field(
      "drawings",
      decode.dict(decode.string, decode.string),
    )
    decode.success(Library(drawings:, active:))
  }
  json.parse(raw, decoder)
}

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String
