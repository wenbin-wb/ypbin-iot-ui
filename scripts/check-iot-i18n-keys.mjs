#!/usr/bin/env node
/**
 * 旧入口，保留兼容（README / PR 模板仍引用该命令）。
 * 实际实现已统一到 check-ui-conventions.mjs：i18n 键检查范围从仅 IoT 扩到全部 views/api，
 * 并增加少量高置信度的弹层 API 门禁。
 */
import './check-ui-conventions.mjs';
