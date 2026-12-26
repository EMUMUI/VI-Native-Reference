const $ = selector => document.querySelector(selector);
const search = $('#search');
let en = false;
try { en = localStorage.viLanguage === 'en'; } catch {}
const t = (zh, english) => en ? english : zh;
const groups = [...new Set(natives.map(r => r.ns))].sort();
const selected = () => natives.find(r => [r.id, r.name].includes(location.hash.slice(1).toUpperCase().replace(/^0X/, '0x')))
    || natives.find(r => r.name === 'GET_ENTITY_COORDS');

function list() {
    const term = search.value.trim().toLowerCase().replaceAll(' ', '_');
    const rows = natives.filter(r => [r.ns+'::'+r.name, r.id, ...r.info, ...r.params.flat()]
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
        section.open = !!term || selected().ns === group;
        const title = document.createElement('summary');
        title.textContent = group + '   ·   ' + items.length;
        section.append(title);
        for (const row of items) {
            const a = document.createElement('a');
            a.href = '#' + row.name;
            a.textContent = row.name;
            if (row === selected()) a.setAttribute('aria-current','page');
            a.onclick = () => document.body.classList.remove('open');
            section.append(a);
        }
        nav.append(section);
    }
}

function render() {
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
    $('#status').textContent = t('上游核验 · ','Upstream · ')+r.confidence;
    $('#info').textContent = t(...r.info);
    const ret = r.signature.split(' ')[0];
    $('#signature').textContent = r.signature.replace(' '+r.name,' '+r.ns+'::'+r.name)+';';
    $('#params').textContent = t('参数','Parameters')+'  ·  '+r.params.length;
    const section = $('section');
    section.replaceChildren();
    if (!r.params.length) section.textContent = t('无需参数。','No arguments required.');
    r.params.forEach(([key,zh,english],i) => {
        const div = document.createElement('div');
        const code = document.createElement('code');
        code.textContent = r.signature.match(/\w+ p\d+/g)[i]+' · '+key;
        div.append(code,t(zh,english));
        section.append(div);
    });
    $('#returns').textContent = t('返回值　','Returns    ')+(ret === 'void' ? t('无 (void)','void') : ret);
    $('#example').textContent = t('调用示例','Example');
    $('#snippet').textContent = '#include "natives.h"\n\n'+r.code;
    $('#copy').textContent = t('复制代码','Copy code');
    $('#warning').textContent = r.warn ? t('此调用会改变游戏状态。请使用测试存档，确认参数后再调用。',
        'Changes game state. Use a test save and check all arguments first.') : '';
    $('#hint').textContent = t('在 ViceHook 脚本线程中调用示例函数。参数别名仅用于说明。示例已检查编译语法，未经游戏内测试。',
        'Call the example on a ViceHook script thread. Parameter aliases are descriptive. Syntax checked only, not tested in game.');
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
$('#reset').onclick = () => { search.value = ''; list(); search.focus(); };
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
