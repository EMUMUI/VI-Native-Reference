const $ = selector => document.querySelector(selector);
const search = $('#search');
let en = false;
try { en = localStorage.viLanguage === 'en'; } catch {}
const t = (zh, english) => en ? english : zh;
const filter = $('#filter');
const catalog = [...natives, ...pending, ...unnamed].sort((a,b) => a.name.localeCompare(b.name));
let lua = false;
const evidence = {
    unnamed: ['SDK 仅提供 Hash 占位名。','Only a hash placeholder is available.'],
    corroborated: ['名称与代码排列顺序相符。','The name matches the code ordering.'],
    guide: ['名称来自第三方资料。','The name comes from a third-party guide.'],
    'inferred-high': ['根据布局和签名推断，置信度较高。','Inferred from layout and signature with high confidence.'],
    'inferred-medium': ['根据布局和签名推断，置信度中等。','Inferred from layout and signature with medium confidence.']
};
const notes = {
    '0xB271E5BC174BBA1F': ['CHANGELOG.md#L718',
        '上游观察到定时天气变化时会设置一个标志。两个浮点参数的作用仍需区分。',
        'Upstream observed a flag during timed weather changes. The roles of the two floats remain unclear.'],
    '0x5F92584040AFFA8B': ['docs/MONEY-LOOKS-MOVEMENT.md#L6',
        '上游试过的载具槽位均返回 -1，并撤回了配件查询的猜测。实际用途未明。',
        'Every vehicle slot tested returned -1. Upstream withdrew the parts lookup hypothesis.'],
    '0xB8122E322D15FD34': ['docs/research/peds-blips-mission-flag.md#L51',
        '上游测试多种标记样式与颜色时均返回 false，未观察到颜色变化。不能据此认定是改色函数。',
        'Several marker styles and colors returned false without visible changes. A color setter is unconfirmed.'],
    '0xC9441974E6FA0BD7': ['docs/compat/larp-20261220-b38-physique.txt#L1',
        '上游推测与角色属性写入有关。该记录只测试了读取函数，没有调用此项。',
        'A character attribute write is suspected. The report only tested reads and did not call this entry.']
};
const statusOf = r => r.confidence === 'unnamed' ? 'unnamed' : r.info ? 'verified' : 'pending';
const label = r => statusOf(r) === 'unnamed' ? t('未命名','Unnamed')
    : r.info ? t('上游已核验','Upstream verified') : t('待核验','Unverified');
const byHash = new Map(catalog.map(r => [r.id.slice(2), r]));
const byName = new Map(catalog.map(r => [r.name.toUpperCase(), r]));
const hex = value => value.trim().toUpperCase().replace(/^#?(?:_?0X)?([A-F0-9]{1,16})$/, '$1');
function selected() {
    const key = location.hash.slice(1);
    return byHash.get(hex(key)) || byName.get(key.toUpperCase()) || byName.get('GET_ENTITY_COORDS');
}

function list() {
    const term = search.value.trim().toLowerCase();
    const hash = hex(term);
    const current = selected();
    const grouped = new Map();
    let count = 0;
    for (const r of catalog) {
        if (filter.value === 'guess' ? !hypotheses[r.id] : filter.value === 'leads' ? !notes[r.id] : filter.value && filter.value !== statusOf(r)) continue;
        if (term && !r.id.slice(2).includes(hash) &&
            ![r.ns+'::'+r.name, r.confidence, ...(r.info || []), ...(r.params?.flat() || []), ...(notes[r.id] || []), ...Object.values(hypotheses[r.id] || {}).filter(v => typeof v === "string")]
                .some(v => v.toLowerCase().includes(term) || v.toLowerCase().includes(term.replaceAll(' ', '_')))) continue;
        if (!grouped.has(r.ns)) grouped.set(r.ns, []);
        grouped.get(r.ns).push(r);
        count++;
    }
    $('#total').textContent = count + t(' 个函数', ' natives');
    $('#reset').textContent = t('重置', 'Reset');
    const nav = $('nav');
    nav.replaceChildren();
    if (!count) nav.textContent = t('没有匹配项，试试名称或 Hash。','No results. Try a name or hash.');
    for (const group of [...grouped.keys()].sort()) {
        const items = grouped.get(group);
        const section = document.createElement('details');
        section.open = !!term || (location.hash !== '' && location.hash !== '#home' && current.ns === group);
        const title = document.createElement('summary');
        title.textContent = group + '   ·   ' + items.length;
        section.append(title);
        const fill = () => {
            if (!section.open || section.children.length > 1) return;
            for (const row of items) {
                const a = document.createElement('a');
                a.href = '#' + (row.confidence === 'unnamed' ? row.id : row.name);
                a.textContent = row.name;
                const h = hypotheses[row.id];
                if (h) {
                    const sub = document.createElement('span');
                    sub.textContent = t('推测 · ','Hypothesis · ')+t(h.zh || h.alias,h.alias);
                    a.append(sub);
                }
                a.dataset.state = statusOf(row);
                a.title = label(row);
                if (row === current && location.hash && location.hash !== '#home') a.setAttribute('aria-current','page');
                a.onclick = () => document.body.classList.remove('open');
                section.append(a);
            }
        };
        section.ontoggle = fill;
        fill();
        nav.append(section);
    }
}

function example(r) {
    for (const selector of ['#example','.editor','#hint']) $(selector).hidden = !r.lua;
    $('#warning').textContent = r.warn ? t('此调用会改变游戏状态。请使用测试存档，确认参数后再调用。',
        'Changes game state. Use a test save and check all arguments first.') : '';
    if (!r.lua) return;
    $('#cpp').setAttribute('aria-pressed', !lua);
    $('#lua').setAttribute('aria-pressed', lua);
    $('#snippet').textContent = lua ? r.lua : '#include "natives.h"\n\n'+r.code;
    $('#copy').textContent = t('复制代码','Copy code');
    $('#hint').textContent = (lua
        ? t('在 ViceLua 或 ViceMenu 的 main.lua 中定义此函数，从回调中调用。实体和向量需传入对应的游戏对象。',
            'Define this helper in ViceLua or ViceMenu main.lua and call it from a callback. Pass game entities and vectors.')
        : t('在 ViceHook 脚本线程中调用示例函数。','Call this helper on a ViceHook script thread.'))
        + t(' 示例已通过语法检查，未经游戏内测试。',' Syntax checked only. No in-game tests.');
}
$('#cpp').onclick = () => { lua = false; example(selected()); };
$('#lua').onclick = () => { lua = true; example(selected()); };
const focusGroups = ['PLAYER', 'PED', 'VEHICLE'];
const checks = {
    '0x11826210DD9800F0': ['对照单人活动、同伴在场和切换角色三种场景。','Compare solo play, a present companion and a character switch.'],
    '0x4C68AA237855126A': ['对照同一角色干燥、入水和晾干时的记录。','Compare the same ped when dry, immersed and drying.'],
    '0x1CCF9BB8A9653CFA': ['分别对照完好、开启、受损和缺失的车门。','Compare intact, open, damaged and missing doors.']
};
function home() {
    document.title = 'VI Native Reference';
    $('#intro').textContent = t('中英文游戏原生函数手册。按 / 搜索名称、用途或十六进制 Hash。已核验条目提供 C++ 和 Lua 示例。',
        'A bilingual native reference. Press / to search by name, purpose or hexadecimal hash. Verified entries include C++ and Lua examples.');
    $('#find').textContent = t('搜索 6,774 个函数','Search 6,774 natives');
    $('#start').textContent = t('示例 · 获取实体坐标 →','Example · Entity coordinates →');
    $('#progress').textContent = t('未命名函数研究','Unnamed native research');
    $('#coverage').textContent = t('1,924 个有分类的未命名函数中，722 个有推测用途。以下三个分类新增游戏实测 0 条。选择分类查看推测列表。',
        '722 of 1,924 categorized unnamed natives have hypotheses. No new game tests in these three groups. Select a group to browse.');
    $('#cards').replaceChildren();
    for (const ns of focusGroups) {
        const rows = unnamed.filter(r => r.ns === ns);
        const matches = rows.filter(r => hypotheses[r.id]);
        const button = document.createElement('button');
        button.innerHTML = '<strong>'+ns+' ↗</strong><progress max="'+rows.length+'" value="'+matches.length+'"></progress>'+
            t('有推测 ','Hypotheses ')+matches.length+' / '+rows.length;
        button.onclick = () => {
            filter.value = 'guess';
            search.value = ns+'::';
            const first = matches.find(r => checks[r.id]);
            location.hash = first.id;
            if (innerWidth <= 760) document.body.classList.add('open');
        };
        $('#cards').append(button);
    }
    $('#guide').textContent = t('如何判断可信度','Reading the evidence');
    $('#legend').textContent = t('上游已核验 · 81 条。核验针对函数行为，部分参数含义仍不明确。\n待核验 · 1,956 条已有名称，尚未确认实际行为。\n未命名 · 4,737 条保留原始 Hash。推测来自新版 ViceHook 的代码与脚本分析，候选名称可能不适用于旧版 SDK。\n提交记录时请附版本、场景、对照和反例。请勿批量调用未知函数。',
        'Upstream verified · 81. Some parameter meanings remain unknown.\nUnverified · 1,956 named entries without confirmed behavior.\nUnnamed · 4,737 original hashes. Hypotheses derive from newer ViceHook code and script analysis. Aliases may not work in the older SDK.\nInclude version, conditions, controls and counterexamples in reports. Avoid bulk calls to unknown functions.');
}
$('#find').onclick = () => {
    if (innerWidth <= 760) document.body.classList.add('open');
    search.focus();
};
function research(r) {
    const h = hypotheses[r.id];
    const block = $('#guess');
    block.replaceChildren();
    if (!h) return;
    const link = document.createElement('a');
    link.href = 'https://github.com/0x000NULL/vicehook/blob/c6df5f9a864b6bc178147325fc9d7fe557a087d8/data/native-names.json#L'+h.line;
    link.textContent = t('代码及脚本依据 ↗','Code and script evidence ↗');
    const title = document.createElement('strong');
    title.textContent = t('推测用途','Hypothesis')+' · '+h.confidence;
    const description = document.createElement('p');
    description.textContent = h.alias+' — '+t(h.zh || h.en,h.en);
    block.append(title,description,link);
    if (checks[r.id]) {
        const plan = document.createElement('p');
        plan.textContent = t('待验证 · ','Proposed comparison · ')+t(...checks[r.id]);
        block.append(plan);
    }
}
function render() {
    const state = filter.value;
    filter.setAttribute('aria-label',t('核验状态','Verification status'));
    filter.replaceChildren(new Option(t('全部状态','All statuses'),''),
        new Option(t('已核验','Verified')+' · '+natives.length,'verified'),
        new Option(t('待核验','Unverified')+' · '+pending.length,'pending'),
        new Option(t('未命名','Unnamed')+' · '+unnamed.length,'unnamed'),
        new Option(t('推测用途','Hypotheses')+' · '+Object.keys(hypotheses).length,'guess'),
        new Option(t('已有线索','With evidence')+' · '+Object.keys(notes).length,'leads'));
    filter.value = state;
    const r = selected();
    document.title = r.name + ' · VI Native Reference';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    $('#lang').textContent = t('English','简体中文');
    search.placeholder = t('搜索名称、Hash 或关键词','Search names, hashes, keywords');
    const isHome = !location.hash || location.hash === '#home';
    $('#overview span').textContent = t('首页与说明', 'Home & guide');
    $('#overview').setAttribute('aria-current', isHome ? 'page' : 'false');
    $('#home').hidden = !isHome;
    $('article').hidden = isHome;
    if (isHome) {
        home();
        list();
        window.scrollTo(0,0);
        return;
    }
    $('#path').textContent = t('函数索引','Natives')+'   /   '+r.ns;
    $('#source').href = 'https://github.com/0x000NULL/vicehook/blob/v0.31.0/sdk/inc/natives.h#L'+r.line;
    $('#source').textContent = t('查看声明 ↗','SDK source ↗');
    $('article h1').textContent = r.name;
    $('#hash').textContent = r.id+'  ⧉';
    $('#hash').title = t('复制 Hash','Copy hash');
    $('#status').classList.toggle('pending', !r.info);
    $('#status').textContent = label(r) + (r.confidence === 'unnamed' ? '' : ' · '+r.confidence);
    $('#status').classList.toggle('unknown', r.confidence === 'unnamed');
    $('#research').hidden = r.confidence !== 'unnamed';
    research(r);
    const note = notes[r.id];
    $('#note').textContent = note ? t(note[1],note[2]) : t('游戏实测 · 暂无可复核记录。','In-game results · No reproducible record yet.');
    $('#ref').hidden = !note;
    if (note) {
        $('#ref').textContent = t('上游观察记录 ↗','Upstream evidence ↗');
        $('#ref').href = 'https://github.com/0x000NULL/vicehook/blob/v0.31.0/'+note[0];
    }
    $('#report').textContent = t('提交核验线索 ↗','Contribute evidence ↗');
    const body = [r.ns, r.signature, 'GTA VI 1.0.2.1 / ViceHook v0.31.0',
        t('来源和复现条件','Source and conditions'), t('对照组与观察结果','Control and observations'),
        t('推测与反例','Hypothesis and counterexamples')].join('\n\n');
    $('#report').href = 'https://github.com/EMUMUI/VI-Native-Reference/issues/new?' +
        new URLSearchParams({title:'[Evidence] '+r.id,body});
    $('#info').textContent = r.info ? t(...r.info) : t(...evidence[r.confidence]) +
        t(' 尚未核验实际行为。以下类型仅反映 SDK 声明，参数含义与返回值需进一步确认。',
          ' Behavior is unverified. Types reflect the SDK declaration only. Argument and return semantics are unknown.');
    const types = r.signature.match(/\w+ p\d+/g) || [];
    const params = r.params || types.map(() => ['', '含义待核验', 'Meaning unverified']);
    const ret = r.signature.split(' ')[0];
    $('#signature').textContent = r.signature.replace(' '+r.name,' '+r.ns+'::'+r.name)+';';
    $('#params').textContent = t('参数','Parameters')+'  ·  '+params.length;
    const section = $('section');
    section.replaceChildren();
    if (!params.length) section.textContent = t('无需参数。','No arguments required.');
    params.forEach(([key,zh,english],i) => {
        const div = document.createElement('div');
        const code = document.createElement('code');
        code.textContent = types[i]+(key ? ' · '+key : '');
        div.append(code,t(zh,english));
        section.append(div);
    });
    $('#returns').textContent = t('返回值　','Returns    ')+(ret === 'void' ? t('无 (void)','void') : ret);
    $('#example').textContent = t('调用示例','Example');
    example(r);
    list();
    if (!search.value) $('nav a[aria-current]')?.scrollIntoView({block:'nearest'});
    window.scrollTo(0,0);
}
async function copy(button,value) {
    const original = button.textContent;
    try {
        await navigator.clipboard.writeText(value);
        button.textContent = t('已复制','Copied');
    } catch {
        window.prompt(t('请手动复制','Copy manually'),value);
        return;
    }
    const label = button.textContent;
    setTimeout(() => { if (button.textContent === label) button.textContent = original; },1200);
}
$('#copy').onclick = e => copy(e.currentTarget,$('#snippet').textContent);
$('#hash').onclick = e => copy(e.currentTarget,selected().id);
$('#lang').onclick = () => {
    en = !en;
    try { localStorage.viLanguage = en ? 'en' : 'zh'; } catch {}
    render();
};
$('#menu').onclick = () => document.body.classList.toggle('open');
filter.onchange = list;
$('#reset').onclick = () => { filter.value = ''; search.value = ''; list(); search.focus(); };
search.oninput = list;
search.onkeydown = e => { if (e.key === 'Enter' && search.value.trim()) $('nav a')?.click(); };
window.onkeydown = e => {
    if (e.key === 'Escape') document.body.classList.remove('open');
    if (e.key !== '/' || e.target === search) return;
    e.preventDefault();
    if (innerWidth <= 760) document.body.classList.add('open');
    search.focus();
};
$('#overview').onclick = () => {
    document.body.classList.remove('open');
    window.scrollTo(0,0);
};
window.onhashchange = () => {
    if (location.hash === '#home' || !location.hash) {
        search.value = '';
        filter.value = '';
        document.body.classList.remove('open');
    }
    render();
};
render();
