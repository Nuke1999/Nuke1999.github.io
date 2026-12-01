//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $dict from "../gleam_stdlib/gleam/dict.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, active) {
    super();
    this.drawings = drawings;
    this.active = active;
  }
}
export const Library$Library = (drawings, active) =>
  new Library(drawings, active);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$active = (value) => value.active;
export const Library$Library$1 = (value) => value.active;

const storage_key = "animator_library";

/**
 * Build the default library from `examples.all` with the first example active.
 */
export function default_library() {
  let drawings = $dict.from_list($examples.all);
  let _block;
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    _block = "";
  } else {
    let name = $.head[0];
    _block = name;
  }
  let active = _block;
  return new Library(drawings, active);
}

function decode_library(raw) {
  let decoder = $decode.field(
    "active",
    $decode.string,
    (active) => {
      return $decode.field(
        "drawings",
        $decode.dict($decode.string, $decode.string),
        (drawings) => { return $decode.success(new Library(drawings, active)); },
      );
    },
  );
  return $json.parse(raw, decoder);
}

/**
 * Load the drawing library from localStorage, falling back to `default_library`
 * if storage is empty, unreadable, or invalid.
 */
export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let raw = $[0];
    let $1 = decode_library(raw);
    if ($1 instanceof Ok) {
      let lib = $1[0];
      let $2 = $dict.is_empty(lib.drawings);
      let $3 = $dict.has_key(lib.drawings, lib.active);
      if (!$2 && $3) {
        return lib;
      } else {
        return default_library();
      }
    } else {
      return default_library();
    }
  } else {
    return default_library();
  }
}

function encode_library(library) {
  let _pipe = $json.object(
    listPrepend(
      ["active", $json.string(library.active)],
      listPrepend(
        [
          "drawings",
          $json.dict(library.drawings, (k) => { return k; }, $json.string),
        ],
        $List$Empty$const,
      ),
    ),
  );
  return $json.to_string(_pipe);
}

/**
 * Persist the drawing library to localStorage.
 */
export function save(library) {
  return storage_set(storage_key, encode_library(library));
}

/**
 * Return the source code of the currently active drawing.
 */
export function active_source(library) {
  let $ = $dict.get(library.drawings, library.active);
  if ($ instanceof Ok) {
    let source = $[0];
    return source;
  } else {
    return "";
  }
}

/**
 * Update the source code of the currently active drawing.
 */
export function update_active_source(library, source) {
  return new Library(
    $dict.insert(library.drawings, library.active, source),
    library.active,
  );
}

/**
 * Switch the active drawing to `name` if it exists in the library.
 */
export function select_drawing(library, name) {
  let $ = $dict.has_key(library.drawings, name);
  if ($) {
    return new Library(library.drawings, name);
  } else {
    return library;
  }
}

/**
 * Add a new drawing (or select it if it already exists) and make it active.
 */
export function create_drawing(library, name, template) {
  let _block;
  let $ = $dict.has_key(library.drawings, name);
  if ($) {
    _block = library.drawings;
  } else {
    _block = $dict.insert(library.drawings, name, template);
  }
  let drawings = _block;
  return new Library(drawings, name);
}

/**
 * Sorted list of all drawing names in the library.
 */
export function drawing_names(library) {
  let _pipe = $dict.keys(library.drawings);
  return $list.sort(_pipe, $string.compare);
}
