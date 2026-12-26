const natives = [
  {
    "name": "CLEAR_PLAYER_WANTED_LEVEL",
    "ns": "PLAYER",
    "id": "0x6D738559B1B46693",
    "confidence": "verified-medium",
    "signature": "void CLEAR_PLAYER_WANTED_LEVEL(Entity p0)",
    "params": [
      [
        "player",
        "玩家实体引用，具体引用来源待确认",
        "Player entity reference. Exact source unconfirmed"
      ]
    ],
    "info": [
      "清除指定玩家的通缉等级。任务逻辑可能重新设置等级。",
      "Clear the player’s wanted level. Mission logic may restore it."
    ],
    "code": "void example0(Entity player) {\n    PLAYER::CLEAR_PLAYER_WANTED_LEVEL(player);\n}",
    "warn": true,
    "line": 4858,
    "lua": "local function clear_player_wanted_level(player)\n    vh.native(\"PLAYER::CLEAR_PLAYER_WANTED_LEVEL\", player)\nend"
  },
  {
    "name": "DISABLE_CONTROL_ACTION",
    "ns": "PAD",
    "id": "0xF863094301664992",
    "confidence": "verified-high",
    "signature": "void DISABLE_CONTROL_ACTION(int p0, Hash p1, BOOL p2)",
    "params": [
      [
        "group",
        "输入组编号",
        "Input group identifier"
      ],
      [
        "control",
        "操作的 32 位哈希",
        "32-bit action hash"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "禁用指定输入组中的操作。按需在输入循环中调用。",
      "Disable an action in one input group during input processing."
    ],
    "code": "void example1(int group, Hash control, BOOL flag) {\n    PAD::DISABLE_CONTROL_ACTION(group, control, flag);\n}",
    "warn": false,
    "line": 3187,
    "lua": "local function disable_control_action(group, control, flag)\n    vh.native(\"PAD::DISABLE_CONTROL_ACTION\", group, control, flag)\nend"
  },
  {
    "name": "ENABLE_CONTROL_ACTION",
    "ns": "PAD",
    "id": "0xA29B3EAACAEDDFDA",
    "confidence": "verified-high",
    "signature": "void ENABLE_CONTROL_ACTION(int p0, Hash p1, BOOL p2)",
    "params": [
      [
        "group",
        "输入组编号",
        "Input group identifier"
      ],
      [
        "control",
        "操作的 32 位哈希",
        "32-bit action hash"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "启用指定输入组中的操作。按需在输入循环中调用。",
      "Enable an action in one input group during input processing."
    ],
    "code": "void example2(int group, Hash control, BOOL flag) {\n    PAD::ENABLE_CONTROL_ACTION(group, control, flag);\n}",
    "warn": false,
    "line": 3189,
    "lua": "local function enable_control_action(group, control, flag)\n    vh.native(\"PAD::ENABLE_CONTROL_ACTION\", group, control, flag)\nend"
  },
  {
    "name": "GET_CLOCK_DAY_OF_MONTH",
    "ns": "CLOCK",
    "id": "0x3ABB7F5A20D02869",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_DAY_OF_MONTH()",
    "params": [],
    "info": [
      "读取游戏时钟的日。",
      "Read the day of the month from the in-game clock."
    ],
    "code": "int example3() {\n    return CLOCK::GET_CLOCK_DAY_OF_MONTH();\n}",
    "warn": false,
    "line": 801,
    "lua": "local function get_clock_day_of_month()\n    return vh.native(\"CLOCK::GET_CLOCK_DAY_OF_MONTH\")\nend"
  },
  {
    "name": "GET_CLOCK_DAY_OF_WEEK",
    "ns": "CLOCK",
    "id": "0x804CFF89B22FD2B3",
    "confidence": "verified-medium",
    "signature": "int GET_CLOCK_DAY_OF_WEEK()",
    "params": [],
    "info": [
      "读取游戏时钟的星期。索引起点未确认。",
      "Read the weekday index from the in-game clock. Index base is unconfirmed."
    ],
    "code": "int example4() {\n    return CLOCK::GET_CLOCK_DAY_OF_WEEK();\n}",
    "warn": false,
    "line": 803,
    "lua": "local function get_clock_day_of_week()\n    return vh.native(\"CLOCK::GET_CLOCK_DAY_OF_WEEK\")\nend"
  },
  {
    "name": "GET_CLOCK_HOURS",
    "ns": "CLOCK",
    "id": "0x3D4E6E6637D30DF7",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_HOURS()",
    "params": [],
    "info": [
      "读取游戏时钟的小时。",
      "Read the hour from the in-game clock."
    ],
    "code": "int example5() {\n    return CLOCK::GET_CLOCK_HOURS();\n}",
    "warn": false,
    "line": 805,
    "lua": "local function get_clock_hours()\n    return vh.native(\"CLOCK::GET_CLOCK_HOURS\")\nend"
  },
  {
    "name": "GET_CLOCK_MINUTES",
    "ns": "CLOCK",
    "id": "0x47DC2440B1E9DDCE",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_MINUTES()",
    "params": [],
    "info": [
      "读取游戏时钟的分钟。",
      "Read the minute from the in-game clock."
    ],
    "code": "int example6() {\n    return CLOCK::GET_CLOCK_MINUTES();\n}",
    "warn": false,
    "line": 807,
    "lua": "local function get_clock_minutes()\n    return vh.native(\"CLOCK::GET_CLOCK_MINUTES\")\nend"
  },
  {
    "name": "GET_CLOCK_MONTH",
    "ns": "CLOCK",
    "id": "0x86154E53D2BB1703",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_MONTH()",
    "params": [],
    "info": [
      "读取游戏时钟的月份。索引起点未确认。",
      "Read the month index from the in-game clock. Index base is unconfirmed."
    ],
    "code": "int example7() {\n    return CLOCK::GET_CLOCK_MONTH();\n}",
    "warn": false,
    "line": 809,
    "lua": "local function get_clock_month()\n    return vh.native(\"CLOCK::GET_CLOCK_MONTH\")\nend"
  },
  {
    "name": "GET_CLOCK_SECONDS",
    "ns": "CLOCK",
    "id": "0x9D4A0F7F49EFE541",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_SECONDS()",
    "params": [],
    "info": [
      "读取游戏时钟的秒。",
      "Read the second from the in-game clock."
    ],
    "code": "int example8() {\n    return CLOCK::GET_CLOCK_SECONDS();\n}",
    "warn": false,
    "line": 811,
    "lua": "local function get_clock_seconds()\n    return vh.native(\"CLOCK::GET_CLOCK_SECONDS\")\nend"
  },
  {
    "name": "GET_CLOCK_YEAR",
    "ns": "CLOCK",
    "id": "0x73B5B7451EC9235D",
    "confidence": "verified-high",
    "signature": "int GET_CLOCK_YEAR()",
    "params": [],
    "info": [
      "读取游戏时钟的年份。",
      "Read the year from the in-game clock."
    ],
    "code": "int example9() {\n    return CLOCK::GET_CLOCK_YEAR();\n}",
    "warn": false,
    "line": 813,
    "lua": "local function get_clock_year()\n    return vh.native(\"CLOCK::GET_CLOCK_YEAR\")\nend"
  },
  {
    "name": "GET_ENTITY_COORDS",
    "ns": "ENTITY",
    "id": "0x6C660BB25792A0F9",
    "confidence": "verified-medium",
    "signature": "Vector3 GET_ENTITY_COORDS(Entity p0, BOOL p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "获取实体的世界坐标，返回 X、Y、Z 三个分量。",
      "Get the entity’s world position as an X, Y, Z vector."
    ],
    "code": "Vector3 example10(Entity entity) {\n    return ENTITY::GET_ENTITY_COORDS(entity, FALSE);\n}",
    "warn": false,
    "line": 994,
    "lua": "local function get_entity_coords(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_COORDS\", entity, false)\nend"
  },
  {
    "name": "GET_ENTITY_HEALTH",
    "ns": "ENTITY",
    "id": "0x158C3F087DC97878",
    "confidence": "verified-high",
    "signature": "int GET_ENTITY_HEALTH(Entity p0)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ]
    ],
    "info": [
      "读取实体当前的生命值，可与生命值上限比较。",
      "Read current health for comparison with maximum health."
    ],
    "code": "int example11(Entity entity) {\n    return ENTITY::GET_ENTITY_HEALTH(entity);\n}",
    "warn": false,
    "line": 1000,
    "lua": "local function get_entity_health(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_HEALTH\", entity)\nend"
  },
  {
    "name": "GET_ENTITY_HEIGHT_ABOVE_GROUND",
    "ns": "ENTITY",
    "id": "0x5F709C16F2C4A451",
    "confidence": "verified-medium",
    "signature": "float GET_ENTITY_HEIGHT_ABOVE_GROUND(Entity p0, BOOL p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "读取实体与地面之间的垂直距离。",
      "Measure vertical distance above the ground."
    ],
    "code": "float example12(Entity entity) {\n    return ENTITY::GET_ENTITY_HEIGHT_ABOVE_GROUND(entity, FALSE);\n}",
    "warn": false,
    "line": 1004,
    "lua": "local function get_entity_height_above_ground(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_HEIGHT_ABOVE_GROUND\", entity, false)\nend"
  },
  {
    "name": "GET_ENTITY_MAX_HEALTH",
    "ns": "ENTITY",
    "id": "0x92E8F3C3EA28A89F",
    "confidence": "verified-high",
    "signature": "int GET_ENTITY_MAX_HEALTH(Entity p0, BOOL p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "读取实体的生命值上限。",
      "Get the maximum health of the entity."
    ],
    "code": "int example13(Entity entity) {\n    return ENTITY::GET_ENTITY_MAX_HEALTH(entity, FALSE);\n}",
    "warn": false,
    "line": 1008,
    "lua": "local function get_entity_max_health(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_MAX_HEALTH\", entity, false)\nend"
  },
  {
    "name": "GET_ENTITY_ROTATION",
    "ns": "ENTITY",
    "id": "0x3CD34B701F635079",
    "confidence": "verified-medium",
    "signature": "Vector3 GET_ENTITY_ROTATION(Entity p0, int p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "order",
        "旋转顺序编号，上游示例使用 2",
        "Rotation order code. Upstream uses 2"
      ]
    ],
    "info": [
      "按指定旋转顺序获取实体的三轴旋转量。角度单位未确认。",
      "Read three rotation components in the selected order. Angular units are unconfirmed."
    ],
    "code": "Vector3 example14(Entity entity) {\n    return ENTITY::GET_ENTITY_ROTATION(entity, 2);\n}",
    "warn": false,
    "line": 1018,
    "lua": "local function get_entity_rotation(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_ROTATION\", entity, 2)\nend"
  },
  {
    "name": "GET_ENTITY_UPRIGHT_VALUE",
    "ns": "ENTITY",
    "id": "0xAE9F3C41A9C67419",
    "confidence": "verified-medium",
    "signature": "float GET_ENTITY_UPRIGHT_VALUE(Entity p0)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ]
    ],
    "info": [
      "读取实体的直立程度，可比较翻转前后的数值。",
      "Read an uprightness measure to compare orientation before and after a roll."
    ],
    "code": "float example15(Entity entity) {\n    return ENTITY::GET_ENTITY_UPRIGHT_VALUE(entity);\n}",
    "warn": false,
    "line": 1032,
    "lua": "local function get_entity_upright_value(entity)\n    return vh.native(\"ENTITY::GET_ENTITY_UPRIGHT_VALUE\", entity)\nend"
  },
  {
    "name": "GET_FRAME_TIME",
    "ns": "MISC",
    "id": "0xEB31C3C7A18DFDD6",
    "confidence": "verified-high",
    "signature": "float GET_FRAME_TIME()",
    "params": [],
    "info": [
      "读取当前帧的时间步长，可用于逐帧更新。",
      "Read the frame time step for per-frame updates."
    ],
    "code": "float example16() {\n    return MISC::GET_FRAME_TIME();\n}",
    "warn": false,
    "line": 2476,
    "lua": "local function get_frame_time()\n    return vh.native(\"MISC::GET_FRAME_TIME\")\nend"
  },
  {
    "name": "GET_GAME_TIMER",
    "ns": "MISC",
    "id": "0x582C0998B0981713",
    "confidence": "verified-high",
    "signature": "int GET_GAME_TIMER()",
    "params": [],
    "info": [
      "读取游戏计时器。两次读数之差可用于测量间隔。",
      "Read the game timer. Subtract two samples to measure an interval."
    ],
    "code": "int example17() {\n    return MISC::GET_GAME_TIMER();\n}",
    "warn": false,
    "line": 2478,
    "lua": "local function get_game_timer()\n    return vh.native(\"MISC::GET_GAME_TIMER\")\nend"
  },
  {
    "name": "GET_OFFSET_FROM_ENTITY_GIVEN_WORLD_COORDS",
    "ns": "ENTITY",
    "id": "0xD3651963B68394E5",
    "confidence": "verified-high",
    "signature": "Vector3 GET_OFFSET_FROM_ENTITY_GIVEN_WORLD_COORDS(Entity p0, Vector3 p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "point",
        "世界空间的 X、Y、Z 坐标",
        "World-space X, Y, Z position"
      ]
    ],
    "info": [
      "将世界坐标转换为相对实体的局部偏移。",
      "Convert a world point to an entity-relative offset."
    ],
    "code": "Vector3 example18(Entity entity, Vector3 point) {\n    return ENTITY::GET_OFFSET_FROM_ENTITY_GIVEN_WORLD_COORDS(entity, point);\n}",
    "warn": false,
    "line": 1038,
    "lua": "local function get_offset_from_entity_given_world_coords(entity, point)\n    return vh.native(\"ENTITY::GET_OFFSET_FROM_ENTITY_GIVEN_WORLD_COORDS\", entity, point)\nend"
  },
  {
    "name": "GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS",
    "ns": "ENTITY",
    "id": "0x4F1ED7B7E7660CD7",
    "confidence": "verified-high",
    "signature": "Vector3 GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS(Entity p0, Vector3 p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "offset",
        "相对实体原点的局部向量",
        "Local vector from the entity origin"
      ]
    ],
    "info": [
      "将实体局部偏移转换为世界坐标。",
      "Convert an entity-relative offset to world coordinates."
    ],
    "code": "Vector3 example19(Entity entity, Vector3 offset) {\n    return ENTITY::GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS(entity, offset);\n}",
    "warn": false,
    "line": 1040,
    "lua": "local function get_offset_from_entity_in_world_coords(entity, offset)\n    return vh.native(\"ENTITY::GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS\", entity, offset)\nend"
  },
  {
    "name": "GET_PLAYERS_LAST_VEHICLE",
    "ns": "PLAYER",
    "id": "0xF4F4E615D069188D",
    "confidence": "verified-medium",
    "signature": "Entity GET_PLAYERS_LAST_VEHICLE()",
    "params": [],
    "info": [
      "获取玩家最近使用的载具，使用前检查返回引用。",
      "Get the player’s last vehicle. Check the reference before use."
    ],
    "code": "Entity example20() {\n    return PLAYER::GET_PLAYERS_LAST_VEHICLE();\n}",
    "warn": false,
    "line": 4868,
    "lua": "local function get_players_last_vehicle()\n    return vh.native(\"PLAYER::GET_PLAYERS_LAST_VEHICLE\")\nend"
  },
  {
    "name": "GET_PLAYER_WANTED_LEVEL",
    "ns": "PLAYER",
    "id": "0xF6740262543ACD06",
    "confidence": "verified-medium",
    "signature": "int GET_PLAYER_WANTED_LEVEL(Entity p0)",
    "params": [
      [
        "player",
        "玩家实体引用，具体引用来源待确认",
        "Player entity reference. Exact source unconfirmed"
      ]
    ],
    "info": [
      "读取指定玩家当前的通缉等级。",
      "Read the current wanted level of a player."
    ],
    "code": "int example21(Entity player) {\n    return PLAYER::GET_PLAYER_WANTED_LEVEL(player);\n}",
    "warn": false,
    "line": 4878,
    "lua": "local function get_player_wanted_level(player)\n    return vh.native(\"PLAYER::GET_PLAYER_WANTED_LEVEL\", player)\nend"
  },
  {
    "name": "IS_CONTROL_JUST_PRESSED",
    "ns": "PAD",
    "id": "0xE224B6D0A7FBE8EF",
    "confidence": "verified-high",
    "signature": "BOOL IS_CONTROL_JUST_PRESSED(int p0, Hash p1)",
    "params": [
      [
        "group",
        "输入组编号",
        "Input group identifier"
      ],
      [
        "control",
        "操作的 32 位哈希",
        "32-bit action hash"
      ]
    ],
    "info": [
      "检测本次输入更新中操作是否刚被按下，适合单次触发。",
      "Test for a new press in this input update, useful for one-shot actions."
    ],
    "code": "BOOL example22(int group, Hash control) {\n    return PAD::IS_CONTROL_JUST_PRESSED(group, control);\n}",
    "warn": false,
    "line": 3199,
    "lua": "local function is_control_just_pressed(group, control)\n    return vh.native(\"PAD::IS_CONTROL_JUST_PRESSED\", group, control)\nend"
  },
  {
    "name": "IS_CONTROL_PRESSED",
    "ns": "PAD",
    "id": "0x6A8DA5B50C5DE432",
    "confidence": "verified-high",
    "signature": "BOOL IS_CONTROL_PRESSED(int p0, Hash p1)",
    "params": [
      [
        "group",
        "输入组编号",
        "Input group identifier"
      ],
      [
        "control",
        "操作的 32 位哈希",
        "32-bit action hash"
      ]
    ],
    "info": [
      "检测操作是否处于按下状态，适合持续输入。",
      "Test whether the action is held for continuous input."
    ],
    "code": "BOOL example23(int group, Hash control) {\n    return PAD::IS_CONTROL_PRESSED(group, control);\n}",
    "warn": false,
    "line": 3203,
    "lua": "local function is_control_pressed(group, control)\n    return vh.native(\"PAD::IS_CONTROL_PRESSED\", group, control)\nend"
  },
  {
    "name": "PLAYER_PED_ID",
    "ns": "PLAYER",
    "id": "0x6471F11FF69D8A77",
    "confidence": "verified-medium",
    "signature": "Entity PLAYER_PED_ID()",
    "params": [],
    "info": [
      "返回本地玩家当前控制的角色实体。切换角色后应重新获取。",
      "Get the local player ped. Refresh the reference after switching characters."
    ],
    "code": "Entity example24() {\n    return PLAYER::PLAYER_PED_ID();\n}",
    "warn": false,
    "line": 4910,
    "lua": "local function player_ped_id()\n    return vh.native(\"PLAYER::PLAYER_PED_ID\")\nend"
  },
  {
    "name": "PRINTBOOL",
    "ns": "DEBUG",
    "id": "0x62632AEC5980F4FC",
    "confidence": "verified-medium",
    "signature": "void PRINTBOOL(BOOL p0)",
    "params": [
      [
        "boolean",
        "待输出的真假值",
        "Boolean to print"
      ]
    ],
    "info": [
      "向游戏调试输出写入布尔值。",
      "Send a boolean to game debug output."
    ],
    "code": "void example25() {\n    DEBUG::PRINTBOOL(TRUE);\n}",
    "warn": false,
    "line": 891,
    "lua": "local function printbool()\n    vh.native(\"DEBUG::PRINTBOOL\", true)\nend"
  },
  {
    "name": "PRINTFLOAT",
    "ns": "DEBUG",
    "id": "0x9610EA9C780FFA36",
    "confidence": "verified-medium",
    "signature": "void PRINTFLOAT(float p0)",
    "params": [
      [
        "scalar",
        "待输出的单精度值",
        "Float to print"
      ]
    ],
    "info": [
      "向游戏调试输出写入浮点值。",
      "Send a floating-point value to game debug output."
    ],
    "code": "void example26() {\n    DEBUG::PRINTFLOAT(0.5f);\n}",
    "warn": false,
    "line": 893,
    "lua": "local function printfloat()\n    vh.native(\"DEBUG::PRINTFLOAT\", 0.5)\nend"
  },
  {
    "name": "PRINTINT",
    "ns": "DEBUG",
    "id": "0xCF25848518D1DCB4",
    "confidence": "verified-medium",
    "signature": "void PRINTINT(int p0)",
    "params": [
      [
        "number",
        "待输出的整数",
        "Integer to print"
      ]
    ],
    "info": [
      "向游戏调试输出写入整数。",
      "Send a whole number to game debug output."
    ],
    "code": "void example27() {\n    DEBUG::PRINTINT(42);\n}",
    "warn": false,
    "line": 895,
    "lua": "local function printint()\n    vh.native(\"DEBUG::PRINTINT\", 42)\nend"
  },
  {
    "name": "PRINTSTRING",
    "ns": "DEBUG",
    "id": "0x5B0F1F5A271C2DD5",
    "confidence": "verified-medium",
    "signature": "void PRINTSTRING(Any p0)",
    "params": [
      [
        "stringCell",
        "有效字符串的原始引用。编码与生存期未确认，勿传任意地址",
        "Valid raw string reference. Encoding and lifetime unknown. Never pass arbitrary addresses"
      ]
    ],
    "info": [
      "向游戏调试输出写入字符串引用。",
      "Send a string reference to game debug output."
    ],
    "code": "void example28(Any stringCell) {\n    DEBUG::PRINTSTRING(stringCell);\n}",
    "warn": false,
    "line": 897,
    "lua": "local function printstring(stringCell)\n    vh.native(\"DEBUG::PRINTSTRING\", stringCell)\nend"
  },
  {
    "name": "PRINTVECTOR",
    "ns": "DEBUG",
    "id": "0xBF463411DC335470",
    "confidence": "verified-medium",
    "signature": "void PRINTVECTOR(Vector3 p0)",
    "params": [
      [
        "vector",
        "待输出的三维向量",
        "Vector to print"
      ]
    ],
    "info": [
      "向游戏调试输出写入三维向量。",
      "Send a 3D vector to game debug output."
    ],
    "code": "void example29(Vector3 vector) {\n    DEBUG::PRINTVECTOR(vector);\n}",
    "warn": false,
    "line": 899,
    "lua": "local function printvector(vector)\n    vh.native(\"DEBUG::PRINTVECTOR\", vector)\nend"
  },
  {
    "name": "SET_CLOCK_TIME",
    "ns": "CLOCK",
    "id": "0x04D21127C5AD3A60",
    "confidence": "verified-high",
    "signature": "void SET_CLOCK_TIME(int p0, int p1, int p2, BOOL p3)",
    "params": [
      [
        "hour",
        "小时，示例使用 12",
        "Hour, 12 in the example"
      ],
      [
        "minute",
        "分钟",
        "Minute"
      ],
      [
        "second",
        "秒",
        "Second"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "设置游戏时间。示例将时钟调到正午。",
      "Set the game clock. The example selects noon."
    ],
    "code": "void example30() {\n    CLOCK::SET_CLOCK_TIME(12, 0, 0, FALSE);\n}",
    "warn": true,
    "line": 823,
    "lua": "local function set_clock_time()\n    vh.native(\"CLOCK::SET_CLOCK_TIME\", 12, 0, 0, false)\nend"
  },
  {
    "name": "SET_ENTITY_COORDS",
    "ns": "ENTITY",
    "id": "0xF9F5FD94F97BC258",
    "confidence": "verified-medium",
    "signature": "void SET_ENTITY_COORDS(Entity p0, Vector3 p1, BOOL p2, BOOL p3, BOOL p4, BOOL p5, float p6)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "point",
        "世界空间的 X、Y、Z 坐标",
        "World-space X, Y, Z position"
      ],
      [
        "flag2",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag3",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag4",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag5",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "extra",
        "浮点选项，上游使用 -1，含义未确认",
        "Float option. Upstream uses -1. Meaning unknown"
      ]
    ],
    "info": [
      "移动实体到指定世界坐标。先确认目的地已加载且可安全放置。",
      "Move an entity to a world position. Check that the destination is loaded and safe."
    ],
    "code": "void example31(Entity entity, Vector3 point) {\n    ENTITY::SET_ENTITY_COORDS(entity, point, FALSE, FALSE, FALSE, FALSE, -1.0f);\n}",
    "warn": true,
    "line": 1154,
    "lua": "local function set_entity_coords(entity, point)\n    vh.native(\"ENTITY::SET_ENTITY_COORDS\", entity, point, false, false, false, false, -1.0)\nend"
  },
  {
    "name": "SET_ENTITY_HEALTH",
    "ns": "ENTITY",
    "id": "0x742054EA53D89812",
    "confidence": "verified-medium",
    "signature": "void SET_ENTITY_HEALTH(Entity p0, int p1, Entity p2, BOOL p3, BOOL p4)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "health",
        "目标生命值，建议先读取上限",
        "Target health. Check the maximum first"
      ],
      [
        "source",
        "附加实体引用，上游传空，具体作用待确认",
        "Additional entity, empty upstream. Exact role unconfirmed"
      ],
      [
        "flag3",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag4",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "直接设置实体生命值。极低的数值可能导致死亡。",
      "Set entity health directly. Low values can be fatal."
    ],
    "code": "void example32(Entity entity, int health) {\n    ENTITY::SET_ENTITY_HEALTH(entity, health, Entity{}, FALSE, FALSE);\n}",
    "warn": true,
    "line": 1164,
    "lua": "local function set_entity_health(entity, health)\n    vh.native(\"ENTITY::SET_ENTITY_HEALTH\", entity, health, nil, false, false)\nend"
  },
  {
    "name": "SET_ENTITY_INVINCIBLE",
    "ns": "ENTITY",
    "id": "0x3BD903475A3C78C9",
    "confidence": "verified-medium",
    "signature": "void SET_ENTITY_INVINCIBLE(Entity p0, BOOL p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "enabled",
        "TRUE 开启，FALSE 关闭",
        "TRUE enables, FALSE disables"
      ]
    ],
    "info": [
      "开关实体的无敌状态。退出功能时恢复原状态。",
      "Toggle invincibility. Restore the previous state when done."
    ],
    "code": "void example33(Entity entity, BOOL enabled) {\n    ENTITY::SET_ENTITY_INVINCIBLE(entity, enabled);\n}",
    "warn": true,
    "line": 1166,
    "lua": "local function set_entity_invincible(entity, enabled)\n    vh.native(\"ENTITY::SET_ENTITY_INVINCIBLE\", entity, enabled)\nend"
  },
  {
    "name": "SET_MAX_WANTED_LEVEL",
    "ns": "PLAYER",
    "id": "0x11DC91E6D75B42D3",
    "confidence": "verified-high",
    "signature": "void SET_MAX_WANTED_LEVEL(int p0)",
    "params": [
      [
        "level",
        "允许的最高通缉等级",
        "Maximum allowed wanted level"
      ]
    ],
    "info": [
      "设置通缉等级上限，当前等级需单独查询。",
      "Set the wanted cap. Query the current level separately."
    ],
    "code": "void example34(int level) {\n    PLAYER::SET_MAX_WANTED_LEVEL(level);\n}",
    "warn": true,
    "line": 4934,
    "lua": "local function set_max_wanted_level(level)\n    vh.native(\"PLAYER::SET_MAX_WANTED_LEVEL\", level)\nend"
  },
  {
    "name": "SET_WEATHER_TYPE",
    "ns": "MISC",
    "id": "0x01F6A4A5A6E8B0E5",
    "confidence": "verified-high",
    "signature": "void SET_WEATHER_TYPE(Hash p0, BOOL p1, BOOL p2, BOOL p3, float p4, BOOL p5, BOOL p6)",
    "params": [
      [
        "weather",
        "天气类型哈希",
        "Weather type hash"
      ],
      [
        "flag1",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag2",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag3",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "amount",
        "天气浮点参数，单位和范围未确认",
        "Weather float with unknown unit and range"
      ],
      [
        "flag5",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag6",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "设置天气类型。仅使用已验证的天气配置。",
      "Set weather using a known working parameter set."
    ],
    "code": "void example35(Hash weather, BOOL flag1, BOOL flag2, BOOL flag3, float amount, BOOL flag5, BOOL flag6) {\n    MISC::SET_WEATHER_TYPE(weather, flag1, flag2, flag3, amount, flag5, flag6);\n}",
    "warn": true,
    "line": 2546,
    "lua": "local function set_weather_type(weather, flag1, flag2, flag3, amount, flag5, flag6)\n    vh.native(\"MISC::SET_WEATHER_TYPE\", weather, flag1, flag2, flag3, amount, flag5, flag6)\nend"
  },
  {
    "name": "VI_GET_AREA_COORDS",
    "ns": "SCRIPT",
    "id": "0xF77F6F37AB9B41BA",
    "confidence": "verified-descriptive",
    "signature": "Vector3 VI_GET_AREA_COORDS(int p0)",
    "params": [
      [
        "area",
        "脚本区域编号",
        "Script area ID"
      ]
    ],
    "info": [
      "读取脚本区域关联的坐标，具体锚点未确认。",
      "Read coordinates associated with a script area. The anchor is unconfirmed."
    ],
    "code": "Vector3 example36(int area) {\n    return SCRIPT::VI_GET_AREA_COORDS(area);\n}",
    "warn": false,
    "line": 5893,
    "lua": "local function vi_get_area_coords(area)\n    return vh.native(\"SCRIPT::VI_GET_AREA_COORDS\", area)\nend"
  },
  {
    "name": "VI_GET_CLOCK_EPOCH_SECONDS",
    "ns": "CLOCK",
    "id": "0xED1BC94D87027417",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_CLOCK_EPOCH_SECONDS()",
    "params": [],
    "info": [
      "返回游戏时钟相对其纪元的秒数。纪元起点未确认。",
      "Read game clock seconds since its epoch. The epoch origin is unknown."
    ],
    "code": "int example37() {\n    return CLOCK::VI_GET_CLOCK_EPOCH_SECONDS();\n}",
    "warn": false,
    "line": 825,
    "lua": "local function vi_get_clock_epoch_seconds()\n    return vh.native(\"CLOCK::VI_GET_CLOCK_EPOCH_SECONDS\")\nend"
  },
  {
    "name": "VI_GET_ENTITY_BONE_POSITION_PACKED",
    "ns": "ENTITY",
    "id": "0x27306B56B7FA2D4E",
    "confidence": "verified-descriptive",
    "signature": "Vector3 VI_GET_ENTITY_BONE_POSITION_PACKED(Entity p0, int p1)",
    "params": [
      [
        "entity",
        "目标实体的有效引用",
        "Valid target entity reference"
      ],
      [
        "bone",
        "骨骼标识，具体编码未确认",
        "Bone identifier. Encoding unconfirmed"
      ]
    ],
    "info": [
      "读取实体骨骼位置，SDK 将结果解包为三维向量。",
      "Read a bone position unpacked as a vector by the SDK."
    ],
    "code": "Vector3 example38(Entity entity, int bone) {\n    return ENTITY::VI_GET_ENTITY_BONE_POSITION_PACKED(entity, bone);\n}",
    "warn": false,
    "line": 1210,
    "lua": "local function vi_get_entity_bone_position_packed(entity, bone)\n    return vh.native(\"ENTITY::VI_GET_ENTITY_BONE_POSITION_PACKED\", entity, bone)\nend"
  },
  {
    "name": "VI_GET_PED_VITAL",
    "ns": "PED",
    "id": "0x8A0D044446E8FB87",
    "confidence": "verified-descriptive",
    "signature": "float VI_GET_PED_VITAL(Entity p0, int p1)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "vital",
        "生理指标索引，读写时应保持一致",
        "Vital index. Use the same one for reads and writes"
      ]
    ],
    "info": [
      "读取角色指定生理指标的当前值。",
      "Read the current value of one ped vital."
    ],
    "code": "float example39(Entity ped, int vital) {\n    return PED::VI_GET_PED_VITAL(ped, vital);\n}",
    "warn": false,
    "line": 3873,
    "lua": "local function vi_get_ped_vital(ped, vital)\n    return vh.native(\"PED::VI_GET_PED_VITAL\", ped, vital)\nend"
  },
  {
    "name": "VI_GET_PED_VITAL_MAX",
    "ns": "PED",
    "id": "0x9B2B5774602469A3",
    "confidence": "verified-descriptive",
    "signature": "float VI_GET_PED_VITAL_MAX(Entity p0, int p1)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "vital",
        "生理指标索引，读写时应保持一致",
        "Vital index. Use the same one for reads and writes"
      ]
    ],
    "info": [
      "读取角色指定生理指标的上限。",
      "Read the maximum of one ped vital."
    ],
    "code": "float example40(Entity ped, int vital) {\n    return PED::VI_GET_PED_VITAL_MAX(ped, vital);\n}",
    "warn": false,
    "line": 3875,
    "lua": "local function vi_get_ped_vital_max(ped, vital)\n    return vh.native(\"PED::VI_GET_PED_VITAL_MAX\", ped, vital)\nend"
  },
  {
    "name": "VI_GET_PERSCHAR_CHARACTER_HASH",
    "ns": "PERSCHAR",
    "id": "0xE14D40F7F7B2B95D",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_PERSCHAR_CHARACTER_HASH(Entity p0)",
    "params": [
      [
        "perschar",
        "持久角色引用",
        "Persistent character reference"
      ]
    ],
    "info": [
      "获取持久角色对应的角色哈希，以整数形式返回。",
      "Read a persistent character’s character hash as an integer."
    ],
    "code": "int example41(Entity perschar) {\n    return PERSCHAR::VI_GET_PERSCHAR_CHARACTER_HASH(perschar);\n}",
    "warn": false,
    "line": 4808,
    "lua": "local function vi_get_perschar_character_hash(perschar)\n    return vh.native(\"PERSCHAR::VI_GET_PERSCHAR_CHARACTER_HASH\", perschar)\nend"
  },
  {
    "name": "VI_GET_PERSISTENT_CHARACTER",
    "ns": "PERSCHAR",
    "id": "0xCFF4391AEED220A9",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_PERSISTENT_CHARACTER(Hash p0)",
    "params": [
      [
        "character",
        "角色标识哈希",
        "Character identifier hash"
      ]
    ],
    "info": [
      "按角色哈希查找持久角色引用，可能为空。",
      "Resolve a character hash to a persistent character reference, possibly empty."
    ],
    "code": "Entity example42(Hash character) {\n    return PERSCHAR::VI_GET_PERSISTENT_CHARACTER(character);\n}",
    "warn": false,
    "line": 4810,
    "lua": "local function vi_get_persistent_character(character)\n    return vh.native(\"PERSCHAR::VI_GET_PERSISTENT_CHARACTER\", character)\nend"
  },
  {
    "name": "VI_GET_PLAYERS_LAST_VEHICLE_B",
    "ns": "PLAYER",
    "id": "0x4696A1E656B0C1F5",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_PLAYERS_LAST_VEHICLE_B()",
    "params": [],
    "info": [
      "获取最近载具的另一接口，与常规版本的差异未确认。",
      "Get the last vehicle via the alternate entry point. Differences are unconfirmed."
    ],
    "code": "Entity example43() {\n    return PLAYER::VI_GET_PLAYERS_LAST_VEHICLE_B();\n}",
    "warn": false,
    "line": 4970,
    "lua": "local function vi_get_players_last_vehicle_b()\n    return vh.native(\"PLAYER::VI_GET_PLAYERS_LAST_VEHICLE_B\")\nend"
  },
  {
    "name": "VI_GET_PLAYER_CHARACTER_HASH",
    "ns": "PLAYER",
    "id": "0x6BB683FC651CCE47",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_PLAYER_CHARACTER_HASH(int p0)",
    "params": [
      [
        "playerIndex",
        "玩家索引，勿与实体引用混用",
        "Player index, distinct from an entity reference"
      ]
    ],
    "info": [
      "根据玩家索引查询角色哈希。",
      "Read the character hash for a player index."
    ],
    "code": "int example44(int playerIndex) {\n    return PLAYER::VI_GET_PLAYER_CHARACTER_HASH(playerIndex);\n}",
    "warn": false,
    "line": 4972,
    "lua": "local function vi_get_player_character_hash(playerIndex)\n    return vh.native(\"PLAYER::VI_GET_PLAYER_CHARACTER_HASH\", playerIndex)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_AREA_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x2C024B662D58A645",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_SCRIPT_AREA_BY_NAME(int p0)",
    "params": [
      [
        "areaName",
        "区域名称的整数标识，编码待确认",
        "Integer area name identifier. Encoding unconfirmed"
      ]
    ],
    "info": [
      "按名称标识查询脚本区域，结果可用于区域坐标查询。",
      "Resolve a script area by name identifier for coordinate queries."
    ],
    "code": "int example45(int areaName) {\n    return SCRIPT::VI_GET_SCRIPT_AREA_BY_NAME(areaName);\n}",
    "warn": false,
    "line": 5895,
    "lua": "local function vi_get_script_area_by_name(areaName)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_AREA_BY_NAME\", areaName)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_ARRAY_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x131BB29DFA1DB33C",
    "confidence": "verified-descriptive",
    "signature": "Any VI_GET_SCRIPT_ARRAY_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称查找脚本数组，返回原始值，布局未确认。",
      "Look up a script array by name. Its raw layout is unknown."
    ],
    "code": "Any example46(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_ARRAY_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5897,
    "lua": "local function vi_get_script_array_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_ARRAY_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_ARRAY_ELEMENT_BY_NAME",
    "ns": "SCRIPT",
    "id": "0xA74F3E653F07CF97",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_SCRIPT_ARRAY_ELEMENT_BY_NAME(Hash p0, int p1)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ],
      [
        "index",
        "数组元素索引，起始值待确认",
        "Array index. Index base unconfirmed"
      ]
    ],
    "info": [
      "读取命名脚本数组中的一个整数。先检查索引范围。",
      "Read an integer from a named script array after checking bounds."
    ],
    "code": "int example47(Hash nameHash, int index) {\n    return SCRIPT::VI_GET_SCRIPT_ARRAY_ELEMENT_BY_NAME(nameHash, index);\n}",
    "warn": false,
    "line": 5899,
    "lua": "local function vi_get_script_array_element_by_name(nameHash, index)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_ARRAY_ELEMENT_BY_NAME\", nameHash, index)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_ARRAY_LENGTH_BY_NAME",
    "ns": "SCRIPT",
    "id": "0xD7871DF8F0309F1A",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_SCRIPT_ARRAY_LENGTH_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "读取命名脚本数组的长度，供遍历前检查。",
      "Get a named script array’s length before iteration."
    ],
    "code": "int example48(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_ARRAY_LENGTH_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5901,
    "lua": "local function vi_get_script_array_length_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_ARRAY_LENGTH_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_ENTITY_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x35AC71F2B30D834B",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_SCRIPT_ENTITY_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称哈希查找脚本中的实体。检查引用是否为空。",
      "Resolve a script entity by name hash. Check for an empty reference."
    ],
    "code": "Entity example49(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_ENTITY_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5903,
    "lua": "local function vi_get_script_entity_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_ENTITY_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_INDEX_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x56681708268EE031",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_SCRIPT_INDEX_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称哈希查找脚本中的索引。未找到时的返回值未确认。",
      "Resolve a script index by name hash. The missing value is unknown."
    ],
    "code": "int example50(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_INDEX_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5905,
    "lua": "local function vi_get_script_index_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_INDEX_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_PERSCHAR_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x3A50DE2EA1CAA9DD",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_SCRIPT_PERSCHAR_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称哈希查找脚本中的持久角色。检查引用是否为空。",
      "Resolve a script persistent character by name hash. Check for an empty reference."
    ],
    "code": "Entity example51(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_PERSCHAR_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5907,
    "lua": "local function vi_get_script_perschar_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_PERSCHAR_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_PROP_BY_NAME",
    "ns": "SCRIPT",
    "id": "0x50B831D1E99F53A5",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_SCRIPT_PROP_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称哈希查找脚本中的道具。检查引用是否为空。",
      "Resolve a script prop by name hash. Check for an empty reference."
    ],
    "code": "Entity example52(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_PROP_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5909,
    "lua": "local function vi_get_script_prop_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_PROP_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SCRIPT_VEHICLE_BY_NAME",
    "ns": "SCRIPT",
    "id": "0xEB4FCC8E8A932C82",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_SCRIPT_VEHICLE_BY_NAME(Hash p0)",
    "params": [
      [
        "nameHash",
        "当前脚本中目标名称的哈希",
        "Target name hash in the active script"
      ]
    ],
    "info": [
      "按名称哈希查找脚本中的载具。检查引用是否为空。",
      "Resolve a script vehicle by name hash. Check for an empty reference."
    ],
    "code": "Entity example53(Hash nameHash) {\n    return SCRIPT::VI_GET_SCRIPT_VEHICLE_BY_NAME(nameHash);\n}",
    "warn": false,
    "line": 5911,
    "lua": "local function vi_get_script_vehicle_by_name(nameHash)\n    return vh.native(\"SCRIPT::VI_GET_SCRIPT_VEHICLE_BY_NAME\", nameHash)\nend"
  },
  {
    "name": "VI_GET_SECONDARY_PLAYER_PED",
    "ns": "PLAYER",
    "id": "0xDA47D31E9BE29968",
    "confidence": "verified-descriptive",
    "signature": "Entity VI_GET_SECONDARY_PLAYER_PED()",
    "params": [],
    "info": [
      "获取另一位主角的角色实体，未加载时需检查引用。",
      "Get the secondary player ped. Check the result if the character is unloaded."
    ],
    "code": "Entity example54() {\n    return PLAYER::VI_GET_SECONDARY_PLAYER_PED();\n}",
    "warn": false,
    "line": 4976,
    "lua": "local function vi_get_secondary_player_ped()\n    return vh.native(\"PLAYER::VI_GET_SECONDARY_PLAYER_PED\")\nend"
  },
  {
    "name": "VI_IS_PED_USABLE",
    "ns": "PED",
    "id": "0x2E7315027B8AAD03",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_IS_PED_USABLE(Entity p0, int p1)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "condition",
        "检查条件编号，取值表未确认",
        "Check condition code. Values unconfirmed"
      ]
    ],
    "info": [
      "检查角色在指定条件下是否可用。",
      "Check whether the ped is usable under a supplied condition."
    ],
    "code": "BOOL example55(Entity ped, int condition) {\n    return PED::VI_IS_PED_USABLE(ped, condition);\n}",
    "warn": false,
    "line": 3877,
    "lua": "local function vi_is_ped_usable(ped, condition)\n    return vh.native(\"PED::VI_IS_PED_USABLE\", ped, condition)\nend"
  },
  {
    "name": "VI_IS_POINT_IN_AREA",
    "ns": "SCRIPT",
    "id": "0x0EC7D28323E8FF56",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_IS_POINT_IN_AREA(int p0, Vector3 p1)",
    "params": [
      [
        "area",
        "脚本区域编号",
        "Script area ID"
      ],
      [
        "point",
        "世界空间的 X、Y、Z 坐标",
        "World-space X, Y, Z position"
      ]
    ],
    "info": [
      "判断世界坐标是否落在脚本区域内。",
      "Test whether a world point lies inside a script area."
    ],
    "code": "BOOL example56(int area, Vector3 point) {\n    return SCRIPT::VI_IS_POINT_IN_AREA(area, point);\n}",
    "warn": false,
    "line": 5913,
    "lua": "local function vi_is_point_in_area(area, point)\n    return vh.native(\"SCRIPT::VI_IS_POINT_IN_AREA\", area, point)\nend"
  },
  {
    "name": "VI_SET_PED_VITAL",
    "ns": "PED",
    "id": "0xC3357AF4A6E5DEC9",
    "confidence": "verified-descriptive",
    "signature": "void VI_SET_PED_VITAL(Entity p0, float p1, int p2)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "value",
        "目标数值，先查询对应指标上限",
        "Desired value. Read the matching maximum first"
      ],
      [
        "vital",
        "生理指标索引，读写时应保持一致",
        "Vital index. Use the same one for reads and writes"
      ]
    ],
    "info": [
      "设置角色生理指标。示例恢复到该指标的上限。",
      "Set a ped vital. This example restores it to its maximum."
    ],
    "code": "void example57(Entity ped, int vital) {\n    const float maximum = PED::VI_GET_PED_VITAL_MAX(ped, vital);\n    if (maximum <= 0) return;\n    PED::VI_SET_PED_VITAL(ped, maximum, vital);\n}",
    "warn": true,
    "line": 3879,
    "lua": "local function vi_set_ped_vital(ped, vital)\n    local maximum = vh.native(\"PED::VI_GET_PED_VITAL_MAX\", ped, vital)\n    if maximum <= 0 then return end\n    vh.native(\"PED::VI_SET_PED_VITAL\", ped, maximum, vital)\nend"
  },
  {
    "name": "VI_CLEAR_HUD_MESSAGE",
    "ns": "TASK",
    "id": "0x028F05B3DB4CB0FA",
    "confidence": "verified-descriptive",
    "signature": "void VI_CLEAR_HUD_MESSAGE(int p0, int p1)",
    "params": [
      [
        "kind",
        "消息类型，例如 7 对应提示",
        "Message kind, e.g. 7 for a hint"
      ],
      [
        "message",
        "该类型内的消息编号",
        "Message ID within this kind"
      ]
    ],
    "info": [
      "按类型和编号清除 HUD 消息。",
      "Dismiss a HUD message by kind and ID."
    ],
    "code": "void example58(int message) {\n    TASK::VI_CLEAR_HUD_MESSAGE(7, message);\n}",
    "warn": true,
    "line": 6556,
    "lua": "local function vi_clear_hud_message(message)\n    vh.native(\"TASK::VI_CLEAR_HUD_MESSAGE\", 7, message)\nend"
  },
  {
    "name": "VI_CHANGE_PLAYER_PED",
    "ns": "_UNNAMED",
    "id": "0x0AB768C90340657C",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_CHANGE_PLAYER_PED(int p0, Entity p1, BOOL p2, BOOL p3, BOOL p4)",
    "params": [
      [
        "playerIndex",
        "玩家索引，勿与实体引用混用",
        "Player index, distinct from an entity reference"
      ],
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "flag2",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag3",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ],
      [
        "flag4",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "切换玩家控制的角色。保存时可能记录替换后的角色。",
      "Switch the controlled ped. A save can retain the replacement."
    ],
    "code": "BOOL example59(int playerIndex, Entity ped) {\n    return _UNNAMED::VI_CHANGE_PLAYER_PED(playerIndex, ped, FALSE, TRUE, FALSE);\n}",
    "warn": true,
    "line": 8220,
    "lua": "local function vi_change_player_ped(playerIndex, ped)\n    return vh.native(\"_UNNAMED::VI_CHANGE_PLAYER_PED\", playerIndex, ped, false, true, false)\nend"
  },
  {
    "name": "VI_GET_CHARACTER_ID_FROM_RECORD_HASH",
    "ns": "_UNNAMED",
    "id": "0x0CDE8ACB5D22736D",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_CHARACTER_ID_FROM_RECORD_HASH(int p0)",
    "params": [
      [
        "record",
        "角色记录的名称哈希",
        "Character record hash"
      ]
    ],
    "info": [
      "从角色记录哈希解析角色 ID，可用于查询属性等级。",
      "Resolve a character record hash to a character ID for attribute queries."
    ],
    "code": "int example60(int record) {\n    return _UNNAMED::VI_GET_CHARACTER_ID_FROM_RECORD_HASH(record);\n}",
    "warn": false,
    "line": 8228,
    "lua": "local function vi_get_character_id_from_record_hash(record)\n    return vh.native(\"_UNNAMED::VI_GET_CHARACTER_ID_FROM_RECORD_HASH\", record)\nend"
  },
  {
    "name": "VI_GET_LEADS_RELATIONSHIP_LEVEL",
    "ns": "PLAYER",
    "id": "0x1042FF45EADB37E1",
    "confidence": "verified-descriptive",
    "signature": "Hash VI_GET_LEADS_RELATIONSHIP_LEVEL()",
    "params": [],
    "info": [
      "获取两位主角的关系等级。上游观察到 0、1、2 三档。",
      "Get the leads’ relationship tier. Upstream observed tiers 0, 1 and 2."
    ],
    "code": "Hash example61() {\n    return PLAYER::VI_GET_LEADS_RELATIONSHIP_LEVEL();\n}",
    "warn": false,
    "line": 4966,
    "lua": "local function vi_get_leads_relationship_level()\n    return vh.native(\"PLAYER::VI_GET_LEADS_RELATIONSHIP_LEVEL\")\nend"
  },
  {
    "name": "VI_GET_HUD_MESSAGE_STATUS",
    "ns": "TASK",
    "id": "0x333B03B7D4BE2E66",
    "confidence": "verified-descriptive",
    "signature": "Hash VI_GET_HUD_MESSAGE_STATUS(int p0, int p1)",
    "params": [
      [
        "kind",
        "消息类型，例如 7 对应提示",
        "Message kind, e.g. 7 for a hint"
      ],
      [
        "message",
        "该类型内的消息编号",
        "Message ID within this kind"
      ]
    ],
    "info": [
      "读取 HUD 消息状态。上游观察到显示时为 4，清除后为 6。",
      "Read HUD status. Upstream observed 4 while visible and 6 after dismissal."
    ],
    "code": "Hash example62(int message) {\n    return TASK::VI_GET_HUD_MESSAGE_STATUS(7, message);\n}",
    "warn": false,
    "line": 6558,
    "lua": "local function vi_get_hud_message_status(message)\n    return vh.native(\"TASK::VI_GET_HUD_MESSAGE_STATUS\", 7, message)\nend"
  },
  {
    "name": "VI_APPLY_ITEM_TO_PED",
    "ns": "_UNNAMED",
    "id": "0x33E80177B03DA5B6",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_APPLY_ITEM_TO_PED(Entity p0, Any p1, int p2, BOOL p3)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "requestA",
        "外观请求的首个原始数据槽，需与下一项配对",
        "First raw appearance request cell. Pair with the next argument"
      ],
      [
        "requestB",
        "同一外观请求的第二部分",
        "Second part of the same appearance request"
      ],
      [
        "flag",
        "布尔选项，具体作用未确认",
        "Boolean option with unconfirmed behavior"
      ]
    ],
    "info": [
      "将已加载的服装应用到角色，返回是否成功。",
      "Apply loaded clothing to a ped and report success."
    ],
    "code": "BOOL example63(Entity ped, Any requestA, int requestB) {\n    return _UNNAMED::VI_APPLY_ITEM_TO_PED(ped, requestA, requestB, FALSE);\n}",
    "warn": true,
    "line": 8218,
    "lua": "local function vi_apply_item_to_ped(ped, requestA, requestB)\n    return vh.native(\"_UNNAMED::VI_APPLY_ITEM_TO_PED\", ped, requestA, requestB, false)\nend"
  },
  {
    "name": "VI_GET_CHARACTER_ATTRIBUTE_BASE_RANK",
    "ns": "_UNNAMED",
    "id": "0x5BEA2E0B99571F5A",
    "confidence": "verified-descriptive",
    "signature": "int VI_GET_CHARACTER_ATTRIBUTE_BASE_RANK(Hash p0, int p1)",
    "params": [
      [
        "character",
        "角色标识哈希",
        "Character identifier hash"
      ],
      [
        "attribute",
        "属性编号，例如 29 对应肌肉",
        "Attribute index, e.g. 29 for muscle"
      ]
    ],
    "info": [
      "查询角色属性基础等级，示例读取肌肉属性。",
      "Read the base rank of an attribute. The example queries muscle."
    ],
    "code": "int example64(Hash character) {\n    return _UNNAMED::VI_GET_CHARACTER_ATTRIBUTE_BASE_RANK(character, 29);\n}",
    "warn": false,
    "line": 8226,
    "lua": "local function vi_get_character_attribute_base_rank(character)\n    return vh.native(\"_UNNAMED::VI_GET_CHARACTER_ATTRIBUTE_BASE_RANK\", character, 29)\nend"
  },
  {
    "name": "VI_GET_LEADS_RELATIONSHIP_VALUE",
    "ns": "PLAYER",
    "id": "0x90E741FD01D39097",
    "confidence": "verified-descriptive",
    "signature": "float VI_GET_LEADS_RELATIONSHIP_VALUE()",
    "params": [],
    "info": [
      "读取两位主角的关系数值，上游记录范围为 0 到 100。",
      "Read the leads’ relationship value. Upstream reports a range of 0 to 100."
    ],
    "code": "float example65() {\n    return PLAYER::VI_GET_LEADS_RELATIONSHIP_VALUE();\n}",
    "warn": false,
    "line": 4968,
    "lua": "local function vi_get_leads_relationship_value()\n    return vh.native(\"PLAYER::VI_GET_LEADS_RELATIONSHIP_VALUE\")\nend"
  },
  {
    "name": "VI_IS_AWARD_GIVEN_TO_INVENTORY",
    "ns": "_UNNAMED",
    "id": "0x97EF00AE2929FDB1",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_IS_AWARD_GIVEN_TO_INVENTORY(int p0, int p1)",
    "params": [
      [
        "inventory",
        "物品栏标识",
        "Inventory identifier"
      ],
      [
        "award",
        "奖励哈希",
        "Award hash"
      ]
    ],
    "info": [
      "检查物品栏是否已收到指定奖励。",
      "Check whether this inventory has received the award."
    ],
    "code": "BOOL example66(int inventory, int award) {\n    return _UNNAMED::VI_IS_AWARD_GIVEN_TO_INVENTORY(inventory, award);\n}",
    "warn": false,
    "line": 8234,
    "lua": "local function vi_is_award_given_to_inventory(inventory, award)\n    return vh.native(\"_UNNAMED::VI_IS_AWARD_GIVEN_TO_INVENTORY\", inventory, award)\nend"
  },
  {
    "name": "VI_SET_WEATHER_SEASON",
    "ns": "MISC",
    "id": "0xA1AFF1EBFAAD1345",
    "confidence": "verified-descriptive",
    "signature": "void VI_SET_WEATHER_SEASON(int p0, int p1)",
    "params": [
      [
        "season",
        "季节名称哈希",
        "Season name hash"
      ],
      [
        "phase",
        "该季节的阶段名称哈希",
        "Season phase name hash"
      ]
    ],
    "info": [
      "通过两个名称哈希设置天气季节及其阶段。",
      "Set the weather season and phase using two name hashes."
    ],
    "code": "void example67(int season, int phase) {\n    MISC::VI_SET_WEATHER_SEASON(season, phase);\n}",
    "warn": true,
    "line": 2560,
    "lua": "local function vi_set_weather_season(season, phase)\n    vh.native(\"MISC::VI_SET_WEATHER_SEASON\", season, phase)\nend"
  },
  {
    "name": "VI_COPY_PED_OUTFIT_TO_COLLECTION",
    "ns": "_UNNAMED",
    "id": "0xB50C7619AE6B8700",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_COPY_PED_OUTFIT_TO_COLLECTION(Entity p0, int p1)",
    "params": [
      [
        "ped",
        "已加载的角色实体",
        "Loaded ped reference"
      ],
      [
        "collection",
        "已创建的服装集合句柄",
        "Existing outfit collection handle"
      ]
    ],
    "info": [
      "将角色当前穿搭复制到已有集合，返回是否成功。",
      "Copy the ped’s current outfit to an existing collection and report success."
    ],
    "code": "BOOL example68(Entity ped, int collection) {\n    return _UNNAMED::VI_COPY_PED_OUTFIT_TO_COLLECTION(ped, collection);\n}",
    "warn": true,
    "line": 8222,
    "lua": "local function vi_copy_ped_outfit_to_collection(ped, collection)\n    return vh.native(\"_UNNAMED::VI_COPY_PED_OUTFIT_TO_COLLECTION\", ped, collection)\nend"
  },
  {
    "name": "VI_GET_DOOR_ID_FROM_NAME_HASH",
    "ns": "_UNNAMED",
    "id": "0xB8F41C8FCC445A9F",
    "confidence": "verified-descriptive",
    "signature": "Any VI_GET_DOOR_ID_FROM_NAME_HASH(int p0)",
    "params": [
      [
        "door",
        "门的名称哈希",
        "Door name hash"
      ]
    ],
    "info": [
      "由门的名称哈希查找门 ID。保留原始返回值。",
      "Resolve a door name hash to a door ID. Preserve the raw return value."
    ],
    "code": "Any example69(int door) {\n    return _UNNAMED::VI_GET_DOOR_ID_FROM_NAME_HASH(door);\n}",
    "warn": false,
    "line": 8230,
    "lua": "local function vi_get_door_id_from_name_hash(door)\n    return vh.native(\"_UNNAMED::VI_GET_DOOR_ID_FROM_NAME_HASH\", door)\nend"
  },
  {
    "name": "VI_REMOVE_VEHICLE_PART",
    "ns": "_UNNAMED",
    "id": "0xBAF45734DD937C4E",
    "confidence": "verified-descriptive",
    "signature": "void VI_REMOVE_VEHICLE_PART(Entity p0, int p1)",
    "params": [
      [
        "vehicle",
        "已加载的目标载具",
        "Loaded target vehicle"
      ],
      [
        "recipe",
        "载具配件配方哈希",
        "Vehicle part recipe hash"
      ]
    ],
    "info": [
      "从载具移除指定配件。",
      "Remove the specified part from a vehicle."
    ],
    "code": "void example70(Entity vehicle, int recipe) {\n    _UNNAMED::VI_REMOVE_VEHICLE_PART(vehicle, recipe);\n}",
    "warn": true,
    "line": 8238,
    "lua": "local function vi_remove_vehicle_part(vehicle, recipe)\n    vh.native(\"_UNNAMED::VI_REMOVE_VEHICLE_PART\", vehicle, recipe)\nend"
  },
  {
    "name": "VI_START_FREE_ROAM_AUTOSAVE",
    "ns": "_UNNAMED",
    "id": "0xC558FB942845F764",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_START_FREE_ROAM_AUTOSAVE()",
    "params": [],
    "info": [
      "请求自由探索模式自动存档，可能覆盖已有进度。返回值不能证明写盘完成。",
      "Request a free-roam autosave. It may overwrite progress. The result does not confirm disk completion."
    ],
    "code": "BOOL example71() {\n    return _UNNAMED::VI_START_FREE_ROAM_AUTOSAVE();\n}",
    "warn": true,
    "line": 8242,
    "lua": "local function vi_start_free_roam_autosave()\n    return vh.native(\"_UNNAMED::VI_START_FREE_ROAM_AUTOSAVE\")\nend"
  },
  {
    "name": "VI_GRANT_AWARD_TO_INVENTORY",
    "ns": "_UNNAMED",
    "id": "0xD164F9540BA81328",
    "confidence": "verified-descriptive",
    "signature": "int VI_GRANT_AWARD_TO_INVENTORY(int p0, Any p1)",
    "params": [
      [
        "inventory",
        "物品栏标识",
        "Inventory identifier"
      ],
      [
        "payload",
        "奖励请求原始数据，布局未确认，勿自行构造",
        "Raw award request. Layout unknown. Do not fabricate values"
      ]
    ],
    "info": [
      "向物品栏发放奖励。结果可能写入存档，返回码含义未确认。",
      "Grant an inventory award. Changes may persist in saves. Result codes are unconfirmed."
    ],
    "code": "int example72(int inventory, Any payload) {\n    return _UNNAMED::VI_GRANT_AWARD_TO_INVENTORY(inventory, payload);\n}",
    "warn": true,
    "line": 8232,
    "lua": "local function vi_grant_award_to_inventory(inventory, payload)\n    return vh.native(\"_UNNAMED::VI_GRANT_AWARD_TO_INVENTORY\", inventory, payload)\nend"
  },
  {
    "name": "VI_DOES_SHOP_OFFER_ITEM",
    "ns": "_UNNAMED",
    "id": "0xD790C2F4B1F419C5",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_DOES_SHOP_OFFER_ITEM(int p0, int p1, int p2, int p3, int p4)",
    "params": [
      [
        "item",
        "商品标识",
        "Item identifier"
      ],
      [
        "counter",
        "柜台或商店标识，具体类型待确认",
        "Counter or shop identifier. Exact type unconfirmed"
      ],
      [
        "option2",
        "上游传 0，具体选项未确认",
        "Zero upstream. Exact option unconfirmed"
      ],
      [
        "category",
        "商品分类标识",
        "Item category identifier"
      ],
      [
        "option4",
        "上游传 0，具体选项未确认",
        "Zero upstream. Exact option unconfirmed"
      ]
    ],
    "info": [
      "检查商店柜台是否供应某件物品。",
      "Check whether a shop counter offers the item."
    ],
    "code": "BOOL example73(int item, int counter, int category) {\n    return _UNNAMED::VI_DOES_SHOP_OFFER_ITEM(item, counter, 0, category, 0);\n}",
    "warn": false,
    "line": 8224,
    "lua": "local function vi_does_shop_offer_item(item, counter, category)\n    return vh.native(\"_UNNAMED::VI_DOES_SHOP_OFFER_ITEM\", item, counter, 0, category, 0)\nend"
  },
  {
    "name": "VI_SET_BLIP_LABEL",
    "ns": "_UNNAMED",
    "id": "0xDDBB343E2839E45E",
    "confidence": "verified-descriptive",
    "signature": "void VI_SET_BLIP_LABEL(int p0, int p1)",
    "params": [
      [
        "blip",
        "地图标记句柄",
        "Map marker handle"
      ],
      [
        "label",
        "文本标签哈希，例如 CT_CONTACTS 的哈希",
        "Text label hash, e.g. the hash of CT_CONTACTS"
      ]
    ],
    "info": [
      "通过文本哈希设置地图标记的标签。",
      "Assign a text label to a map blip by hash."
    ],
    "code": "void example74(int blip, int label) {\n    _UNNAMED::VI_SET_BLIP_LABEL(blip, label);\n}",
    "warn": true,
    "line": 8240,
    "lua": "local function vi_set_blip_label(blip, label)\n    vh.native(\"_UNNAMED::VI_SET_BLIP_LABEL\", blip, label)\nend"
  },
  {
    "name": "VI_SET_LEADS_RELATIONSHIP_VALUE",
    "ns": "PLAYER",
    "id": "0xE511D254B392363D",
    "confidence": "verified-descriptive",
    "signature": "void VI_SET_LEADS_RELATIONSHIP_VALUE(int p0, int p1)",
    "params": [
      [
        "arg0",
        "关系设置所需整数，参数语义未确认",
        "Relationship integer with unconfirmed semantics"
      ],
      [
        "arg1",
        "关系设置所需整数，参数语义未确认",
        "Relationship integer with unconfirmed semantics"
      ]
    ],
    "info": [
      "修改两位主角的关系数值。两个整数的对应关系仍待确认，仅演示调用格式。",
      "Set the leads’ relationship value. The two argument roles remain unresolved. Syntax only."
    ],
    "code": "void example75(int arg0, int arg1) {\n    PLAYER::VI_SET_LEADS_RELATIONSHIP_VALUE(arg0, arg1);\n}",
    "warn": true,
    "line": 4982,
    "lua": "local function vi_set_leads_relationship_value(arg0, arg1)\n    vh.native(\"PLAYER::VI_SET_LEADS_RELATIONSHIP_VALUE\", arg0, arg1)\nend"
  },
  {
    "name": "VI_CREATE_OUTFIT_COLLECTION",
    "ns": "PLAYER",
    "id": "0xF3C87E2F9F2FF6B1",
    "confidence": "verified-descriptive",
    "signature": "int VI_CREATE_OUTFIT_COLLECTION()",
    "params": [],
    "info": [
      "创建空服装集合并返回句柄。避免逐帧创建。",
      "Create an empty outfit collection and return its handle. Avoid per-frame allocation."
    ],
    "code": "int example76() {\n    return PLAYER::VI_CREATE_OUTFIT_COLLECTION();\n}",
    "warn": true,
    "line": 4962,
    "lua": "local function vi_create_outfit_collection()\n    return vh.native(\"PLAYER::VI_CREATE_OUTFIT_COLLECTION\")\nend"
  },
  {
    "name": "VI_ADD_VEHICLE_PART",
    "ns": "_UNNAMED",
    "id": "0xF8D9720AB9633C40",
    "confidence": "verified-descriptive",
    "signature": "void VI_ADD_VEHICLE_PART(Entity p0, int p1)",
    "params": [
      [
        "vehicle",
        "已加载的目标载具",
        "Loaded target vehicle"
      ],
      [
        "recipe",
        "载具配件配方哈希",
        "Vehicle part recipe hash"
      ]
    ],
    "info": [
      "给载具安装配件，可能替换同槽位的现有配件。",
      "Fit a vehicle part. This may replace a part in the same slot."
    ],
    "code": "void example77(Entity vehicle, int recipe) {\n    _UNNAMED::VI_ADD_VEHICLE_PART(vehicle, recipe);\n}",
    "warn": true,
    "line": 8216,
    "lua": "local function vi_add_vehicle_part(vehicle, recipe)\n    vh.native(\"_UNNAMED::VI_ADD_VEHICLE_PART\", vehicle, recipe)\nend"
  },
  {
    "name": "VI_IS_OUTFIT_LOOK_LOADED",
    "ns": "_UNNAMED",
    "id": "0xFCB8DFE9665755DB",
    "confidence": "verified-descriptive",
    "signature": "BOOL VI_IS_OUTFIT_LOOK_LOADED(Any p0, int p1)",
    "params": [
      [
        "requestA",
        "外观请求的首个原始数据槽，需与下一项配对",
        "First raw appearance request cell. Pair with the next argument"
      ],
      [
        "requestB",
        "同一外观请求的第二部分",
        "Second part of the same appearance request"
      ]
    ],
    "info": [
      "检查服装外观加载请求是否已完成。",
      "Check whether an outfit appearance request has loaded."
    ],
    "code": "BOOL example78(Any requestA, int requestB) {\n    return _UNNAMED::VI_IS_OUTFIT_LOOK_LOADED(requestA, requestB);\n}",
    "warn": false,
    "line": 8236,
    "lua": "local function vi_is_outfit_look_loaded(requestA, requestB)\n    return vh.native(\"_UNNAMED::VI_IS_OUTFIT_LOOK_LOADED\", requestA, requestB)\nend"
  },
  {
    "name": "_GET_ASPECT_RATIO",
    "ns": "GRAPHICS",
    "id": "0xF9F0FE6C20641BA6",
    "confidence": "verified-medium",
    "signature": "float _GET_ASPECT_RATIO()",
    "params": [],
    "info": [
      "读取当前画面的宽高比。",
      "Read the display aspect ratio."
    ],
    "code": "float example79() {\n    return GRAPHICS::_GET_ASPECT_RATIO();\n}",
    "warn": false,
    "line": 1948,
    "lua": "local function _get_aspect_ratio()\n    return vh.native(\"GRAPHICS::_GET_ASPECT_RATIO\")\nend"
  },
  {
    "name": "_GET_NUM_FREE_SLOTS_IN_PED_POOL",
    "ns": "PED",
    "id": "0x356EA71DCEC88712",
    "confidence": "verified-high",
    "signature": "Hash _GET_NUM_FREE_SLOTS_IN_PED_POOL()",
    "params": [],
    "info": [
      "读取角色池剩余槽位数量。SDK 使用无符号 Hash 类型返回计数。",
      "Read the remaining ped pool capacity. The SDK represents the count as an unsigned Hash."
    ],
    "code": "Hash example80() {\n    return PED::_GET_NUM_FREE_SLOTS_IN_PED_POOL();\n}",
    "warn": false,
    "line": 4603,
    "lua": "local function _get_num_free_slots_in_ped_pool()\n    return vh.native(\"PED::_GET_NUM_FREE_SLOTS_IN_PED_POOL\")\nend"
  }
];
