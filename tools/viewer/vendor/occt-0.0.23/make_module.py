#!/usr/bin/env python3
"""make_module.py <the published dist/occt-import-js.js> -> occt-import-js.mjs beside this file. Three changes, each checked to apply once:
1. an `export default` line, so a module worker can load it;
2. and 3. two glue functions that Emscripten builds from text with `new Function` are written out as plain functions that do the same
   (what its own -sDYNAMIC_EXECUTION=0 build does), so the worker needs no 'unsafe-eval'."""
import os, sys
s = open(sys.argv[1]).read()
def swap(start, end, new):
    global s
    assert s.count(start) == 1, start
    a = s.index(start); b = s.index(end, a) + len(end); s = s[:a] + new + s[b:]
swap("let[args,invokerFnBody]=createJsInvoker(", "return createNamedFunction(humanName,invokerFn)}",
     "if(isAsync)throwBindingError('async is not supported');var invokerFn=function(...given){if(given.length!==argCount-2){throwBindingError(`function ${humanName} called with ${given.length} arguments, expected ${argCount-2}`)}"
     "var destructors=needsDestructorStack?[]:null;var wired=[];if(isClassMethodFunc)wired.push(argTypes[1].toWireType(destructors,this));for(var i=0;i<argCount-2;++i)wired.push(argTypes[i+2].toWireType(destructors,given[i]));"
     "var rv=cppInvokerFunc(cppTargetFunc,...wired);if(needsDestructorStack){runDestructors(destructors)}else{var first=isClassMethodFunc?1:2;for(var i=first;i<argTypes.length;++i){if(argTypes[i].destructorFunction!==null)argTypes[i].destructorFunction(wired[i-first])}}"
     "if(returns)return argTypes[0].fromWireType(rv)};return createNamedFunction(humanName,invokerFn)}")
swap("var functionBody=`return function (obj, func, destructorsRef, args) {\\n`;", "var invokerFunction=newFunc(Function,params)(...args);",
     "var invokerFunction=(obj,func,destructorsRef,args)=>{var list=kind===0?[obj]:[];var offset=0;for(var i=0;i<argCount;++i){list.push(types[i].readValueFromPointer(args+offset));offset+=types[i].argPackAdvance}"
     "var rv=kind===1?new func(...list):func.call(...list);if(!retType.isVoid)return emval_returnValue(retType,destructorsRef,rv)};")
assert "newFunc(Function" not in s
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "occt-import-js.mjs")
open(out, "w").write("/* occt-import-js 0.0.23 (LGPL-2.1), https://github.com/kovacsv/occt-import-js. Changed for vywr by make_module.py beside this file, which says what and why. */\n" + s + "export default occtimportjs;\n")
