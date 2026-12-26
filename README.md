# VI Native Reference

双击 index.html 离线阅读。按 / 搜索函数名、Hash 或中英文关键词。用 #GET_ENTITY_COORDS 直达指定函数。
Open index.html offline. Press / to search by name, hash or keyword. Use #GET_ENTITY_COORDS for a direct link.

## Coverage / 覆盖范围

GTA VI 1.0.2.1 · ViceHook v0.31.0 · 81 upstream verified entries, excluding verified-deny.
仅收录上游标记为 verified 的非禁用条目。核验标签描述上游证据，不保证每个参数的含义或示例运行结果。
Examples are C++17 helper functions for a ViceHook script thread. They are not standalone plugins.
Use a separate test save. Unknown parameter semantics are labeled. Runtime behavior has not been retested.

## Maintenance / 维护

Edit natives.js to update the bilingual entries. Use Python 3.10+ and MinGW g++ to validate against the versioned SDK.

    python check.py path/to/vicehook/sdk/inc

## Sources / 来源

- [ScriptHook VI NativeDB](https://github.com/modpapi/scripthook-vi) under [CC BY 4.0](NativeDB-LICENSE.txt).
- [ViceHook](https://github.com/0x000NULL/vicehook/tree/v0.31.0) by Ethan Aldrich under [MIT](ViceHook-LICENSE.txt).
  Data files include data/natives-1794606036.json, data/native-names.json and sdk/inc/natives.h.
- Changes include selection by ID, translated descriptions, descriptive aliases and new C++ examples.
  Function IDs, SDK signatures and confidence labels retain their upstream values.
- Navigation inspired by [FiveM Native Reference](https://docs.fivem.net/natives/).
