<script>
  import { onMount } from 'svelte';

  // 组件库数据
  const components = [
    { id: 'button', name: '按钮', icon: '🔘', category: '基础组件' },
    { id: 'input', name: '输入框', icon: '📝', category: '基础组件' },
    { id: 'card', name: '卡片', icon: '🗂️', category: '布局组件' },
    { id: 'chart', name: '图表', icon: '📊', category: '数据组件' },
    { id: 'modal', name: '弹窗', icon: '🪟', category: '交互组件' },
    { id: 'table', name: '表格', icon: '📋', category: '数据组件' }
  ];

  // 画布上的组件实例
  let canvasComponents = [];
  let nextId = 1;

  // 拖拽功能
  function handleDragStart(event, component) {
    event.dataTransfer.setData('component', JSON.stringify(component));
  }

  function handleDrop(event) {
    event.preventDefault();
    const componentData = JSON.parse(event.dataTransfer.getData('component'));
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const newComponent = {
      ...componentData,
      instanceId: `comp-${nextId++}`,
      x,
      y,
      width: 200,
      height: 100,
      props: {}
    };

    canvasComponents = [...canvasComponents, newComponent];
  }

  function handleDragOver(event) {
    event.preventDefault();
  }
</script>

<div class="workbench-container">
  <!-- 左侧组件库 -->
  <div class="sidebar">
    <h2>组件库</h2>
    <div class="component-categories">
      <div class="category">
        <h3>基础组件</h3>
        <div class="component-list">
          {#each components.filter(c => c.category === '基础组件') as component}
            <div
              class="component-item"
              draggable="true"
              on:dragstart={e => handleDragStart(e, component)}
            >
              <span class="component-icon">{component.icon}</span>
              <span class="component-name">{component.name}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="category">
        <h3>布局组件</h3>
        <div class="component-list">
          {#each components.filter(c => c.category === '布局组件') as component}
            <div
              class="component-item"
              draggable="true"
              on:dragstart={e => handleDragStart(e, component)}
            >
              <span class="component-icon">{component.icon}</span>
              <span class="component-name">{component.name}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="category">
        <h3>数据组件</h3>
        <div class="component-list">
          {#each components.filter(c => c.category === '数据组件') as component}
            <div
              class="component-item"
              draggable="true"
              on:dragstart={e => handleDragStart(e, component)}
            >
              <span class="component-icon">{component.icon}</span>
              <span class="component-name">{component.name}</span>
            </div>
          {/each}
        </div>
      </div>

      <div class="category">
        <h3>交互组件</h3>
        <div class="component-list">
          {#each components.filter(c => c.category === '交互组件') as component}
            <div
              class="component-item"
              draggable="true"
              on:dragstart={e => handleDragStart(e, component)}
            >
              <span class="component-icon">{component.icon}</span>
              <span class="component-name">{component.name}</span>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>

  <!-- 中间画布 -->
  <div class="canvas-container">
    <div
      class="canvas"
      on:drop={handleDrop}
      on:dragover={handleDragOver}
    >
      {#each canvasComponents as component}
        <div
          class="canvas-component"
          style={`left: ${component.x}px; top: ${component.y}px; width: ${component.width}px; height: ${component.height}px;`}
        >
          <div class="component-header">
            <span class="component-title">{component.name}</span>
            <div class="component-actions">
              <button class="action-btn">✏️</button>
              <button class="action-btn">🗑️</button>
            </div>
          </div>
          <div class="component-content">
            {component.icon}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- 右侧属性面板 -->
  <div class="property-panel">
    <h2>属性面板</h2>
    <div class="property-content">
      <p>选择一个组件以编辑其属性</p>
    </div>
  </div>
</div>

<style>
  .workbench-container {
    display: grid;
    grid-template-columns: 280px 1fr 320px;
    gap: 20px;
    height: calc(100vh - 120px);
  }

  .sidebar {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    padding: 20px;
    overflow-y: auto;
  }

  .sidebar h2 {
    margin: 0 0 20px 0;
    font-size: 1.2rem;
    color: #333;
  }

  .category h3 {
    margin: 16px 0 12px 0;
    font-size: 0.9rem;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .component-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    margin-bottom: 8px;
    background: #f8f9fa;
    border-radius: 8px;
    cursor: grab;
    transition: all 0.2s ease;
  }

  .component-item:hover {
    background: #e9ecef;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .component-item:active {
    cursor: grabbing;
  }

  .component-icon {
    font-size: 1.5rem;
  }

  .component-name {
    font-size: 0.95rem;
    color: #333;
  }

  .canvas-container {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    overflow: hidden;
  }

  .canvas {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #667eea10 0%, #764ba210 100%);
    background-size: 20px 20px;
    position: relative;
    overflow: auto;
  }

  .canvas-component {
    position: absolute;
    background: white;
    border: 2px solid #667eea;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    cursor: move;
    transition: all 0.3s ease;
  }

  .canvas-component:hover {
    border-color: #764ba2;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }

  .component-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 14px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 6px 6px 0 0;
  }

  .component-title {
    font-size: 0.9rem;
    font-weight: 600;
  }

  .component-actions {
    display: flex;
    gap: 8px;
  }

  .action-btn {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    width: 28px;
    height: 28px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
    transition: all 0.2s ease;
  }

  .action-btn:hover {
    background: rgba(255, 255, 255, 0.3);
  }

  .component-content {
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    height: calc(100% - 60px);
    font-size: 3rem;
    color: #667eea;
  }

  .property-panel {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    padding: 20px;
    overflow-y: auto;
  }

  .property-panel h2 {
    margin: 0 0 20px 0;
    font-size: 1.2rem;
    color: #333;
  }

  .property-content {
    color: #666;
  }
</style>
