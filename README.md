# VI Native Reference

双击 index.html 离线阅读。按 / 搜索函数名、Hash 或中英文关键词。用 #GET_ENTITY_COORDS 直达指定函数。
Open index.html offline. Press / to search by name, hash or keyword. Use #GET_ENTITY_COORDS for a direct link.

## Coverage / 覆盖范围

GTA VI 1.0.2.1 · ViceHook v0.31.0 · 6,774 entries including 4,737 unnamed hashes. 81 upstream verified with C++17 and Lua 5.4 examples.
1,956 unverified entries show SDK declarations only. The amber marker denotes an unverified name or behavior.
Use the status selector or search for corroborated (1165), guide (550), inferred-high (32) or inferred-medium (209).
Lua helpers use [vh.native](https://github.com/0x000NULL/vicehook/blob/v0.31.0/docs/lua-api.md) inside ViceLua or ViceMenu.
绿色标记对应 81 个上游已核验函数，支持 C++ 和 Lua 示例。橙色标记对应 1,956 个待核验函数，仅列 SDK 声明。核验标签描述上游证据，不保证每个参数的含义或示例运行结果。
Examples are C++17 helper functions for a ViceHook script thread. They are not standalone plugins.
Use a separate test save. Unknown parameter semantics are labeled. Runtime behavior has not been retested.

## Maintenance / 维护

Edit natives.js, pending.js and unnamed.js to update the bilingual entries. Use Python 3.10+ and MinGW g++ and Lua 5.4 (luac) to validate against the versioned SDK.

    python check.py path/to/vicehook/sdk/inc

## Sources / 来源

- [ScriptHook VI NativeDB](https://github.com/modpapi/scripthook-vi) under [CC BY 4.0](NativeDB-LICENSE.txt).
- [ViceHook](https://github.com/0x000NULL/vicehook/tree/v0.31.0) by Ethan Aldrich under [MIT](ViceHook-LICENSE.txt).
  Data files include data/natives-1794606036.json, data/native-names.json and sdk/inc/natives.h.
- Changes include selection by ID, translated descriptions, descriptive aliases and new C++ examples.
  Function IDs, SDK signatures and confidence labels retain their upstream values.
- Navigation inspired by [FiveM Native Reference](https://docs.fivem.net/natives/).
## Hash lookup / 用途核验

Search for 0xB271E5BC174BBA1F, b271e5bc174bba1f or _0xB271E5BC174BBA1F.
Use the hash link [timed weather observation](https://emumui.github.io/VI-Native-Reference/#0xB271E5BC174BBA1F).
Select “With evidence” to review leads. Gray markers indicate unnamed entries. The 53 conflicting names and two denied entries are excluded.

搜索支持带前缀或裸十六进制 Hash，保留前导零。灰色标记代表未命名。选择“已有线索”查看记录。
未收录 53 个命名冲突条目和 2 个禁用条目。SDK 命名空间仅供分类。

1. 按 Hash 核对版本与声明，优先查阅公开调用记录。Match the build and declaration, then inspect published usage.
2. 通过条目中的 GitHub 链接提交来源、对照条件、观察结果与反例。Report sources, controls, observations and counterexamples.
3. 在独立证据和可重复观察相互印证前保留占位名。Keep the placeholder until repeatable observations corroborate independent evidence.
4. 避免批量试调用未知函数。Avoid speculative calls. Never attach private saves or account data.

## Hypotheses / 推测用途

[Source snapshot](https://github.com/0x000NULL/vicehook/blob/c6df5f9a864b6bc178147325fc9d7fe557a087d8/data/native-names.json)
from ViceHook by Ethan Aldrich (MIT). Filtered by full ID for build 1794606036, with Chinese summaries for PLAYER, PED and VEHICLE.
722 inferred labels supplement the baseline SDK. No inferred entry has been promoted to verified.
原版声明仍以 v0.31.0 为准。新版命名来自代码和脚本线索。只有可复核的游戏行为记录才能用于实测结论。
