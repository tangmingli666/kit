<script>
	import { writable } from 'svelte/store';
	import dndZone from 'svelte-dnd-action';
	import ComponentLibrary from '../components/ComponentLibrary.svelte';
	import PageCanvas from '../components/PageCanvas.svelte';
	import Toolbar from '../components/Toolbar.svelte';

	// 页面组件列表
	const pageComponents = writable([]);
	// 组件库列表
	const components = [
		{ id: 'text', type: 'text', label: '文本', content: '文本内容', style: { fontSize: '16px', color: '#000000' } },
		{ id: 'image', type: 'image', label: '图片', src: 'https://via.placeholder.com/300', alt: '图片', style: { width: '100%' } },
		{ id: 'button', type: 'button', label: '按钮', text: '按钮', style: { backgroundColor: '#007bff', color: '#ffffff', padding: '10px 20px' } },
		{ id: 'container', type: 'container', label: '容器', style: { padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' } },
		{ id: 'header', type: 'header', label: '标题', text: '标题', level: 1, style: { fontSize: '24px', fontWeight: 'bold' } },
		{ id: 'paragraph', type: 'paragraph', label: '段落', text: '这是一个段落文本...', style: { fontSize: '14px', lineHeight: '1.5' } }
	];

	// 保存页面
	const savePage = () => {
		const pageData = { components: $pageComponents, timestamp: new Date().toISOString() };
		localStorage.setItem('pageBuilderPage', JSON.stringify(pageData));
		alert('页面已保存到本地');
	};

	// 加载页面
	const loadPage = () => {
		const saved = localStorage.getItem('pageBuilderPage');
		if (saved) {
			const pageData = JSON.parse(saved);
			pageComponents.set(pageData.components);
			alert('页面已加载');
		}
	};

	// 导出页面
	const exportPage = () => {
		const pageData = { components: $pageComponents };
		const dataStr = JSON.stringify(pageData, null, 2);
		const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
		const exportFileDefaultName = 'page.json';
		const linkElement = document.createElement('a');
		linkElement.setAttribute('href', dataUri);
		linkElement.setAttribute('download', exportFileDefaultName);
		linkElement.click();
	};

	// 导入页面
	const importPage = () => {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = '.json';
		input.onchange = (e) => {
			const file = e.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = (event) => {
					try {
						const pageData = JSON.parse(event.target.result);
						if (pageData.components) {
							pageComponents.set(pageData.components);
							alert('页面已导入');
						}
					} catch (error) {
						alert('导入失败：JSON格式错误');
					}
				};
				reader.readAsText(file);
			}
		};
		input.click();
	};

	// 清空页面
	const clearPage = () => {
		if (confirm('确定要清空页面吗？')) {
			pageComponents.set([]);
		}
	};
</script>

<div class="page-builder">
	<Toolbar
		{savePage}
		{loadPage}
		{exportPage}
		{importPage}
		{clearPage}
	/>
	
	<div class="main-content">
		<ComponentLibrary {components} />
		<PageCanvas {pageComponents} />
	</div>
</div>

<style>
	.page-builder {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		font-family: Arial, sans-serif;
	}

	.main-content {
		display: flex;
		flex: 1;
		overflow: hidden;
	}
</style>
