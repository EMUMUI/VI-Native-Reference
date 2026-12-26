const $ = selector => document.querySelector(selector);
const search = $('#search');
let en = false;
try { en = localStorage.viLanguage === 'en'; } catch {}
const t = (zh, english) => en ? english : zh;
const filter = $('#filter');
const catalog = [...natives, ...pending].sort((a,b) => a.name.localeCompare(b.name));
let lua = false;
const evidence = {
    corroborated: ['名称与代码排列顺序相符。','The name matches the code ordering.'],
    guide: ['名称来自第三方资料。','The name comes from a third-party guide.'],
    'inferred-high': ['根据布局和签名推断，置信度较高。','Inferred from layout and signature with high confidence.'],
    'inferred-medium': ['根据布局和签名推断，置信度中等。','Inferred from layout and signature with medium confidence.']
};
const groups = [...new Set(catalog.map(r => r.ns))].sort();
const selected = () => catalog.find(r => [r.id, r.name].includes(location.hash.slice(1).toUpperCase().replace(/^0X/, '0x')))
    || natives.find(r => r.name === 'GET_ENTITY_COORDS');

function list() {
    const term = search.value.trim().toLowerCase().replaceAll(' ', '_');
    const current = selected();
    const rows = catalog.filter(r => (!filter.value || filter.value === (r.info ? 'verified' : 'pending'))
        && [r.ns+'::'+r.name, r.id, r.confidence, ...r.info || [], ...r.params?.flat() || []]
        .some(value => value.toLowerCase().includes(term) || value.toLowerCase().includes(term.replaceAll('_',' '))));
    $('#total').textContent = rows.length + t(' 个函数', ' natives');
    $('#reset').textContent = t('重置', 'Reset');
    const nav = $('nav');
    nav.replaceChildren();
    if (!rows.length) nav.textContent = t('没有匹配项，试试名称或 Hash。','No results. Try a name or hash.');
    for (const group of groups) {
        const items = rows.filter(r => r.ns === group);
        if (!items.length) continue;
        const section = document.createElement('details');
        section.open = !!term || current.ns === group;
        const title = document.createElement('summary');
        title.textContent = group + '   ·   ' + items.length;
        section.append(title);
        for (const row of items) {
            const a = document.createElement('a');
            a.href = '#' + row.name;
            a.textContent = row.name;
            a.dataset.state = row.info ? 'verified' : 'pending';
            a.title = row.info ? t('上游已核验','Upstream verified') : t('待核验','Unverified');
            if (row === current) a.setAttribute('aria-current','page');
            a.onclick = () => document.body.classList.remove('open');
            section.append(a);
        }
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
        new Option(t('待核验','Unverified')+' · '+pending.length,'pending'));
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
    $('#status').textContent = (r.info ? t('上游已核验','Upstream verified') : t('待核验','Unverified'))+' · '+r.confidence;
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
search.onkeydown = e => { if (e.key === 'Enter') $('nav a')?.click(); };
window.onkeydown = e => {
    if (e.key === 'Escape') document.body.classList.remove('open');
    if (e.key !== '/' || e.target === search) return;
    e.preventDefault();
    if (innerWidth <= 760) document.body.classList.add('open');
    search.focus();
};
window.onhashchange = render;
render();
