// 组件类型定义
export const ComponentType = {
  BUTTON: 'button',
  INPUT: 'input',
  CARD: 'card',
  CHART: 'chart',
  MODAL: 'modal',
  TABLE: 'table',
  CONTAINER: 'container'
};

// 组件实例
export class ComponentInstance {
  constructor(type, x = 0, y = 0, width = 200, height = 100) {
    this.instanceId = `comp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    this.type = type;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.props = {};
    this.children = [];
    this.parentId = null;
    this.visible = true;
    this.style = {};
  }
}

// 工作区状态
export class WorkspaceState {
  constructor() {
    this.components = [];
    this.selectedComponent = null;
    this.zoom = 1;
    this.pan = { x: 0, y: 0 };
    this.history = [];
    this.historyIndex = -1;
  }
}

// 条件触发规则
export class TriggerRule {
  constructor() {
    this.id = `rule-${Date.now()}`;
    this.event = '';
    this.condition = '';
    this.action = '';
  }
}

// 用户权限
export class UserPermission {
  constructor() {
    this.userId = '';
    this.role = 'viewer'; // owner, editor, viewer
    this.permissions = {};
  }
}
