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
        if (filter.value === 'leads' ? !notes[r.id] : filter.value && filter.value !== statusOf(r)) continue;
        if (term && !r.id.slice(2).includes(hash) &&
            ![r.ns+'::'+r.name, r.confidence, ...(r.info || []), ...(r.params?.flat() || []), ...(notes[r.id] || [])]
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
        section.open = !!term || current.ns === group;
        const title = document.createElement('summary');
        title.textContent = group + '   ·   ' + items.length;
        section.append(title);
        const fill = () => {
            if (!section.open || section.children.length > 1) return;
            for (const row of items) {
                const a = document.createElement('a');
                a.href = '#' + (row.confidence === 'unnamed' ? row.id : row.name);
                a.textContent = row.name;
                a.dataset.state = statusOf(row);
                a.title = label(row);
                if (row === current) a.setAttribute('aria-current','page');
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
function render() {
    const state = filter.value;
    filter.setAttribute('aria-label',t('核验状态','Verification status'));
    filter.replaceChildren(new Option(t('全部状态','All statuses'),''),
        new Option(t('已核验','Verified')+' · '+natives.length,'verified'),
        new Option(t('待核验','Unverified')+' · '+pending.length,'pending'),
        new Option(t('未命名','Unnamed')+' · '+unnamed.length,'unnamed'),
        new Option(t('已有线索','With evidence')+' · '+Object.keys(notes).length,'leads'));
    filter.value = state;
    const r = selected();
    document.title = r.name + ' · VI Native Reference';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    $('#lang').textContent = t('English','简体中文');
    search.placeholder = t('搜索名称、Hash 或关键词','Search names, hashes, keywords');
    $('#path').textContent = t('函数索引','Natives')+'   /   '+r.ns;
    $('#source').href = 'https://github.com/0x000NULL/vicehook/blob/v0.31.0/sdk/inc/natives.h#L'+r.line;
    $('#source').textContent = t('查看声明 ↗','SDK source ↗');
    $('h1').textContent = r.name;
    $('#hash').textContent = r.id+'  ⧉';
    $('#hash').title = t('复制 Hash','Copy hash');
    $('#status').classList.toggle('pending', !r.info);
    $('#status').textContent = label(r) + (r.confidence === 'unnamed' ? '' : ' · '+r.confidence);
    $('#status').classList.toggle('unknown', r.confidence === 'unnamed');
    $('#research').hidden = r.confidence !== 'unnamed';
    const note = notes[r.id];
    $('#note').textContent = note ? t(note[1],note[2]) : t('暂无行为证据。请勿盲调未知函数。',
        'No behavior evidence yet. Avoid calling unknown functions blindly.');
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
window.onhashchange = render;
render();
