"""Load a catalogue function so that the trial scripts in this folder can call it.

Only the vetted copies in blender/berries are ever loaded: the ones the blender's harvester
passed (no imports beyond a short list, no files, network or processes).

  Python      imported from blender/berries as it stands.
  JavaScript  handed to the blender's own runner (blender/sandbox.py, blender/js_runner.js):
              a separate Node process started without permission to write files or start
              processes, with a time limit on every call. Values cross as plain JSON.

Nothing fetched from a catalogue repository is run from anywhere else.
"""
import importlib
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "blender"))

_bridge = None


def load(node):
    """The callable for one function node of the graph. Raises LookupError if it has no vetted copy."""
    global _bridge
    berry = node.get("berry")
    if not berry:
        raise LookupError("%s has no copy in blender/berries" % node["label"])
    stem = os.path.basename(berry).rsplit(".", 1)[0]
    if berry.endswith(".py"):
        return getattr(importlib.import_module("berries." + stem), node["label"])
    if _bridge is None:
        import sandbox                      # blender/sandbox.py
        _bridge = sandbox.NodeBridge(timeout_ms=2000)
    with open(os.path.join(ROOT, *berry.split("/")), encoding="utf-8") as fh:
        code = fh.read()
    return _bridge.function(stem, node["label"], code)


def close():
    global _bridge
    if _bridge is not None:
        _bridge.close()
        _bridge = None


def name(node):
    return "%s (%s)" % (node["label"], node["repository"])
