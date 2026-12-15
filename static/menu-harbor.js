'use strict';
'require baseclass';
'require ui';

const symbols = {
	status: 'M2 13h5l3-9 4 16 3-7h5',
	system: 'M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
	services: 'M4 4h6v6H4zM14 14h6v6h-6zM4 14h6v6H4zM17 3v8m-4-4h8',
	network: 'M2 9q10-10 20 0M5 13q7-7 14 0M8 17q4-4 8 0M12 20h.1',
	vpn: 'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM9 12l2 2 4-5',
	logout: 'M10 4H4v16h6M9 12h12m-5-5 5 5-5 5',
	other: 'M3 7h7l2-3h9v15H3z'
};

function icon(name) {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	const path = document.createElementNS(svg.namespaceURI, 'path');
	path.setAttribute('d', symbols[name] || symbols.other);
	svg.setAttribute('viewBox', '0 0 24 24');
	svg.setAttribute('aria-hidden', 'true');
	svg.appendChild(path);
	return svg;
}

function link(node, path, current) {
	const anchor = E('a', { href: L.url(...path, node.name) });
	anchor.textContent = _(node.title);
	if (current)
		anchor.setAttribute('aria-current', 'page');
	return anchor;
}

function renderGroup(node, mode, route) {
	const children = ui.menu.getChildren(node);
	const active = route[1] === node.name;
	if (!children.length) {
		const item = link(node, [mode], active);
		item.prepend(icon(node.name));
		return item;
	}

	const group = E('details');
	group.open = active;
	const summary = E('summary');
	summary.textContent = _(node.title);
	summary.prepend(icon(node.name));
	group.appendChild(summary);
	for (const child of children)
		group.appendChild(link(child, [mode, node.name], active && route[2] === child.name));
	return group;
}

function renderTabs(tree, route) {
	const container = document.getElementById('tabmenu');
	let node = tree;
	for (let depth = 0; depth < route.length; depth++) {
		node = node.children?.[route[depth]];
		if (!node)
			break;
		if (depth < 2)
			continue;
		const tabs = E('ul', { class: 'tabs' });
		for (const child of ui.menu.getChildren(node)) {
			const active = child.name === route[depth + 1];
			const item = E('li', { class: 'tabmenu-item-' + child.name + (active ? ' active' : '') });
			item.appendChild(link(child, route.slice(0, depth + 1), active));
			tabs.appendChild(item);
		}
		if (tabs.childElementCount) {
			container.appendChild(tabs);
			container.style.display = '';
		}
	}
}

return baseclass.extend({
	async __init__() {
		const nav = document.getElementById('topmenu');
		const toggle = document.getElementById('harbor-toggle');
		function expand(open) {
			nav.classList.toggle('expanded', open);
			toggle.setAttribute('aria-expanded', String(open));
		}
		toggle.addEventListener('click', () => expand(!nav.classList.contains('expanded')));
		document.addEventListener('keydown', event => {
			if (event.key === 'Escape' && nav.classList.contains('expanded')) {
				expand(false);
				toggle.focus();
			}
		});

		const tree = await ui.menu.load();
		const route = L.env.dispatchpath;
		const modes = ui.menu.getChildren(tree);
		const modeMenu = document.getElementById('modemenu');
		const current = L.env.requestpath[0] || modes[0]?.name;
		for (const mode of modes) {
			const active = mode.name === current;
			modeMenu.appendChild(E('li', { class: active ? 'active' : '' }, [link(mode, [], active)]));
			if (active)
				for (const node of ui.menu.getChildren(mode))
					nav.appendChild(renderGroup(node, mode.name, route));
		}
		modeMenu.hidden = modes.length < 2;
		renderTabs(tree, route);
	}
});
