<template>
  <div class="seatmark-container">
    <!-- 顶部工具栏 -->
    <div class="toolbar">
      <div class="tool-group">
        <el-select
          v-model="buildingId"
          placeholder="选择建筑"
          size="small"
          clearable
          @change="handleBuildingChange"
        >
          <el-option
            v-for="building in buildings"
            :key="building.strValue"
            :label="building.strKey"
            :value="building.strValue"
          />
        </el-select>
      </div>

      <div class="tool-group">
        <el-select
          v-model="floorId"
          placeholder="选择楼层"
          size="small"
          clearable
          @change="handleFloorChange"
        >
          <el-option
            v-for="floor in floors"
            :key="floor.strValue"
            :label="floor.strKey"
            :value="floor.strValue"
          />
        </el-select>
      </div>

      <!-- <div class="tool-group">
        <el-select
          v-model="areaId"
          placeholder="选择区域"
          size="small"
          clearable
          @change="handleAreaChange"
        >
          <el-option
            v-for="area in areasFromApi"
            :key="area.id"
            :label="area.name"
            :value="area.id"
          />
        </el-select>
      </div> -->

      <div class="tool-group">
        <el-input
          v-model="workstation_name"
          placeholder="工位号"
          size="small"
          prefix-icon="el-icon-search"
          clearable
          :disabled="!backgroundImage"
          @input="searchSeats"
        />
      </div>

      <div class="tool-group">
        <el-input
          v-model="user_name"
          placeholder="姓名"
          size="small"
          prefix-icon="el-icon-search"
          clearable
          :disabled="!backgroundImage"
          @input="searchSeats"
        />
      </div>

      <div class="tool-group">
        <el-select
          v-model="departmentFilter"
          placeholder="部门筛选"
          size="small"
          clearable
          :disabled="!backgroundImage"
          @change="filterByDepartment"
        >
          <el-option
            v-for="dept in departments"
            :key="dept.id"
            :label="dept.name"
            :value="dept.id"
          />
        </el-select>
      </div>
      <!-- 加个筛选按钮 -->
      <div class="tool-group">
        <el-button
          size="small"
          type="primary"
          icon="el-icon-search"
          @click="filterSeats"
        />
      </div>

      <div class="tool-group">
        <el-button
          size="small"
          type="success"
          icon="el-icon-printer"
          :disabled="!backgroundImage || seats.length === 0"
          @click="handlePrint"
        >
          打印工位图
        </el-button>
      </div>

      <!-- 调试工具组 - 仅测试环境显示 -->
      <div v-if="isDevelopmentMode" class="tool-group debug-tools">
        <el-button
          size="small"
          type="info"
          icon="el-icon-setting"
          title="获取当前视图信息"
          @click="getCurrentViewInfo"
        >
          调试位置
        </el-button>
        <el-button
          size="small"
          type="warning"
          icon="el-icon-position"
          title="测试直接定位到(0,0)"
          @click="testDirectPositioning"
        >
          测试定位
        </el-button>
        <el-button
          size="small"
          type="danger"
          icon="el-icon-view"
          title="显示原点(0,0)标记"
          @click="showOriginMarker"
        >
          显示原点
        </el-button>
        <el-button
          size="small"
          type="success"
          icon="el-icon-location-information"
          title="分析画布边界"
          @click="analyzeCanvasBounds"
        >
          分析边界
        </el-button>
        <el-button
          size="small"
          type="primary"
          icon="el-icon-aim"
          title="精确定位到SVG原点"
          @click="locateToSVGOrigin"
        >
          定位SVG原点
        </el-button>
        <el-button
          size="small"
          type="primary"
          icon="el-icon-star-on"
          title="将当前位置记录为此楼层的默认位置"
          @click="recordCurrentAsFloorPosition"
        >
          记录当前位置
        </el-button>
      </div>

      <!-- 编辑模式工具组 - 仅测试环境显示拖拽和编辑功能 -->
      <div class="tool-group">
        <el-button-group>
          <el-button
            :type="currentMode === 'SELECT' ? 'primary' : 'default'"
            size="small"
            icon="el-icon-edit"
            :disabled="!backgroundImage"
            @click="setMode('SELECT')"
          />
          <!-- 拖拽模式 - 仅测试环境显示 -->
          <el-button
            v-if="isDevelopmentMode"
            :type="currentMode === 'DRAG' ? 'primary' : 'default'"
            size="small"
            icon="el-icon-rank"
            :disabled="!backgroundImage"
            @click="setMode('DRAG')"
          />
          <!-- 添加和删除功能 - 仅测试环境显示 -->
          <template v-if="isDevelopmentMode">
            <el-button
              :type="currentMode === 'ADD_SEAT' ? 'primary' : 'default'"
              size="small"
              icon="el-icon-plus"
              :disabled="!backgroundImage"
              @click="setMode('ADD_SEAT')"
            >
              添加座位
            </el-button>
            <!-- <el-button
              :type="currentMode === 'ADD_AREA' ? 'primary' : 'default'"
              size="small"
              icon="el-icon-crop"
              :disabled="!backgroundImage"
              @click="setMode('ADD_AREA')"
            >
              添加区域
            </el-button> -->
            <el-button
              :type="currentMode === 'DELETE' ? 'primary' : 'default'"
              size="small"
              icon="el-icon-delete"
              :disabled="!backgroundImage"
              @click="setMode('DELETE')"
            >
              删除
            </el-button>
          </template>
        </el-button-group>
      </div>
    </div>

    <div v-loading="loading" class="main-content" element-loading-text="加载中...">

      <!-- 画布区域 - 将鼠标事件绑定到容器上而不是svg元素 -->
      <div
        ref="canvasContainer"
        class="canvas-container"
        :class="{ 'drag-mode': currentMode === 'DRAG' }"
        @mousedown="handleContainerMouseDown"
        @mousemove="handleContainerMouseMove"
        @mouseup="handleContainerMouseUp"
        @mouseleave="handleContainerMouseLeave"
        @wheel="handleContainerWheel"
      >
        <!-- 未加载图片提示 -->
        <div v-if="!backgroundImage" class="empty-state">
          <i class="el-icon-loading"></i>
          <p>正在加载平面图...</p>
        </div>

        <!-- 画布 -->
        <div v-else class="svg-canvas">
          <!-- 画布控制按钮 - 仅测试环境显示 -->
          <div v-if="isDevelopmentMode" class="canvas-controls">
            <el-button-group>
              <el-button size="mini" icon="el-icon-zoom-in" title="放大" @click="zoomIn" />
              <el-button size="mini" icon="el-icon-zoom-out" title="缩小" @click="zoomOut" />
              <el-button size="mini" icon="el-icon-refresh" title="重置缩放" @click="resetZoom" />
              <!-- <el-button size="mini" icon="el-icon-full-screen" title="适应窗口" @click="fitToScreen" /> -->
            </el-button-group>
          </div>

          <svg
            ref="svgCanvas"
            :class="{ 'drag-cursor': currentMode === 'DRAG' }"
            @dblclick="handleCanvasDoubleClick"
          >
            <image
              :href="backgroundImage"
              x="0"
              y="0"
              :width="imageWidth || '100%'"
              :height="imageHeight || '100%'"
            />

            <!-- 区域 -->
            <g class="areas-group">
              <rect
                v-for="area in areas"
                :key="'area-' + area.id"
                :x="area.x"
                :y="area.y"
                :width="area.width"
                :height="area.height"
                :fill="area.color"
                fill-opacity="0.2"
                stroke="black"
                stroke-width="1"
                :class="['area', {
                  selected: selectedElement && selectedElement.id === area.id && selectedElement.type === 'area',
                  highlighted: area.highlighted
                }]"
                @click="selectElement(area, 'area', $event)"
              />
            </g>

            <!-- 座位 -->
            <g class="seats-group">
              <!-- 已有座位 -->
              <g
                v-for="seat in seats"
                :key="'seat-' + seat.id"
                class="seat-group"
                :class="{ selected: selectedElement && selectedElement.id === seat.id && selectedElement.type === 'seat' }"
                @click="selectElement(seat, 'seat', $event)"
                @mouseenter="showSeatTooltip(seat, $event)"
                @mouseleave="hideSeatTooltip()"
              >
                <rect
                  :x="seat.x"
                  :y="seat.y"
                  :width="seat.width"
                  :height="seat.height"
                  :fill="getSeatColor(seat)"
                  stroke="black"
                  stroke-width="1"
                  :class="['seat',
                           { selected: selectedElement && selectedElement.id === seat.id && selectedElement.type === 'seat' },
                           { highlighted: seat.highlighted },
                           { 'area-highlighted': seat.areaHighlighted },
                           { allocated: seat.employeeName },
                           { 'from-api': seat.isFromAPI }
                  ]"
                />
                <!-- 座位编号文本 -->
                <text
                  :x="seat.x + seat.width / 2"
                  :y="seat.y + seat.height / 2 + 5"
                  text-anchor="middle"
                  font-size="18"
                  :fill="getSeatTextColor(seat)"
                >{{ seat.workstation_name }}</text>
              </g>
            </g>

            <!-- 绘图临时元素 -->
            <rect
              v-if="isDrawing && (currentMode === 'ADD_SEAT' || currentMode === 'ADD_AREA')"
              :x="Math.min(drawingStart.x, currentMousePos.x)"
              :y="Math.min(drawingStart.y, currentMousePos.y)"
              :width="Math.abs(currentMousePos.x - drawingStart.x)"
              :height="Math.abs(currentMousePos.y - drawingStart.y)"
              fill="none"
              stroke="blue"
              stroke-width="1"
              stroke-dasharray="4"
            />

            <!-- 原点标记 -->
            <g v-if="showOrigin" class="origin-marker">
              <!-- 坐标轴线 -->
              <line x1="0" y1="-50" x2="0" y2="50" stroke="#ff0000" stroke-width="3" />
              <line x1="-50" y1="0" x2="50" y2="0" stroke="#ff0000" stroke-width="3" />
              <!-- 原点圆圈 -->
              <circle cx="0" cy="0" r="10" fill="#ff0000" stroke="#ffffff" stroke-width="2" />
              <!-- 原点标签 -->
              <text x="15" y="-15" font-size="16" font-weight="bold" fill="#ff0000">(0,0)</text>
              <!-- 网格线 -->
              <g v-if="showGrid" stroke="#ff0000" stroke-width="0.5" opacity="0.3">
                <line v-for="i in 20" :key="'vline-' + i" :x1="i * 100" y1="-1000" :x2="i * 100" y2="1000" />
                <line v-for="i in 20" :key="'hline-' + i" x1="-1000" :y1="i * 100" x2="1000" :y2="i * 100" />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <!-- 属性面板 -->
      <div class="property-panel" :class="{ visible: selectedElement !== null }">
        <div class="panel-header">
          <h3>{{ selectedElement ? (selectedElement.type === 'seat' ? '座位属性' : '区域属性') : '' }}</h3>
          <el-button type="text" icon="el-icon-close" @click="cancelSelection" />
        </div>
        <div v-if="selectedElement" class="panel-content">
          <!-- 座位属性表单 -->
          <div v-if="selectedElement.type === 'seat'" class="seat-properties">
            <el-form label-width="80px" size="small">
              <el-form-item label="工位名称">
                <el-select
                  v-model="selectedElement.id"
                  placeholder="请选择工位名称"
                  clearable
                  filterable
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in amsWorkstationFreeList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="员工姓名">
                <el-input v-model="selectedElement.staff_name" />
              </el-form-item>
              <el-form-item label="工号">
                <el-input v-model="selectedElement.staff_job_number" />
              </el-form-item>
              <el-form-item label="所属部门">
                <el-select v-model="selectedElement.departmentId" placeholder="选择部门" clearable>
                  <el-option
                    v-for="dept in departments"
                    :key="dept.id"
                    :label="dept.name"
                    :value="dept.id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="所在区域">
                <el-select v-model="selectedElement.areaId" placeholder="选择区域" clearable>
                  <el-option
                    v-for="area in areasFromApi.concat(areas)"
                    :key="area.id"
                    :label="area.name"
                    :value="area.id"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="X坐标">
                <el-input v-model.number="selectedElement.x" type="number" />
              </el-form-item>
              <el-form-item label="Y坐标">
                <el-input v-model.number="selectedElement.y" type="number" />
              </el-form-item>
            </el-form>
          </div>

          <!-- 区域属性表单 -->
          <div v-else-if="selectedElement.type === 'area'" class="area-properties">
            <el-form label-width="80px" size="small">
              <el-form-item label="区域名称">
                <el-input v-model="selectedElement.name" />
              </el-form-item>
              <el-form-item label="区域类型">
                <el-select v-model="selectedElement.areaType" placeholder="选择区域类型">
                  <el-option
                    v-for="type in areaTypes"
                    :key="type.value"
                    :label="type.label"
                    :value="type.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item label="容纳人数">
                <el-input-number v-model="selectedElement.capacity" :min="0" />
              </el-form-item>
              <el-form-item label="区域颜色">
                <el-color-picker v-model="selectedElement.color" />
              </el-form-item>
              <el-form-item label="描述">
                <el-input v-model="selectedElement.description" type="textarea" rows="3" />
              </el-form-item>
            </el-form>
          </div>

          <div class="panel-footer">
            <el-button type="primary" size="small" @click="applyChanges">应用</el-button>
            <el-button size="small" @click="cancelSelection">取消</el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 图例 -->
    <div class="legend-container">
      <div class="legend-section">
        <h4>部门颜色</h4>
        <div class="legend-items">
          <div
            v-for="dept in departments"
            :key="dept.id"
            class="legend-item"
          >
            <span class="color-box" :style="{backgroundColor: dept.color}"></span>
            <span class="legend-label">{{ dept.name }}</span>
          </div>
        </div>
      </div>
      <div class="legend-section">
        <h4>区域类型</h4>
        <div class="legend-items">
          <div
            v-for="type in areaTypes"
            :key="type.value"
            class="legend-item"
          >
            <span class="color-box area-type-box" :class="type.value"></span>
            <span class="legend-label">{{ type.label }}</span>
          </div>
        </div>
      </div>
      <div class="legend-section">
        <h4>座位状态</h4>
        <div class="legend-items">
          <div class="legend-item">
            <span class="color-box" style="background-color: #ffffff;"></span>
            <span class="legend-label">未分配</span>
          </div>
          <div class="legend-item">
            <span class="color-box" style="background-color: #91d5ff;"></span>
            <span class="legend-label">已分配</span>
          </div>
          <div class="legend-item">
            <span class="color-box" style="background-color: #ffffff; border: 2px solid #ff3b30;"></span>
            <span class="legend-label">工号高亮</span>
          </div>
          <div class="legend-item">
            <span class="color-box" style="background-color: #ffffff; border: 2px solid #5ac8fa;"></span>
            <span class="legend-label">区域高亮</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 导出数据预览弹窗 -->
    <el-dialog title="座位数据预览" :visible.sync="dataPreviewVisible" width="70%">
      <div class="data-preview">
        <el-tabs>
          <el-tab-pane label="座位数据">
            <pre>{{ JSON.stringify(seats, null, 2) }}</pre>
          </el-tab-pane>
          <el-tab-pane label="区域数据">
            <pre>{{ JSON.stringify(areas, null, 2) }}</pre>
          </el-tab-pane>
        </el-tabs>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dataPreviewVisible = false">关闭</el-button>
        <el-button type="primary" @click="exportData">导出数据</el-button>
      </span>
    </el-dialog>

    <!-- 打印专用模板 -->
    <div id="printTemplate" style="display: none;">
      <!-- 第一页：左半部分（含重叠区域） -->
      <div class="print-page">
        <svg
          class="print-svg-page"
          :viewBox="`0 0 ${(imageWidth || 2000) / 2 + 70} ${imageHeight || 1500}`"
          preserveAspectRatio="xMidYMid meet"
        >
          <!-- 背景图 -->
          <image
            v-if="backgroundImage"
            :href="backgroundImage"
            x="0"
            y="0"
            :width="imageWidth || 2000"
            :height="imageHeight || 1500"
          />

          <!-- 区域（左半部分含重叠） -->
          <g class="print-areas-group">
            <rect
              v-for="area in areas"
              :key="'print-area-page1-' + area.id"
              :x="area.x"
              :y="area.y"
              :width="area.width"
              :height="area.height"
              :fill="area.color"
              fill-opacity="0.1"
              stroke="black"
              stroke-width="2"
            />
          </g>

          <!-- 座位（左半部分含重叠） -->
          <g class="print-seats-group">
            <g
              v-for="seat in seats"
              :key="'print-seat-page1-' + seat.id"
              class="print-seat-group"
            >
              <rect
                :x="seat.x"
                :y="seat.y"
                :width="seat.width"
                :height="seat.height"
                :fill="getPrintSeatColor(seat)"
                stroke="black"
                stroke-width="1"
              />
              <text
                :x="seat.x + seat.width / 2"
                :y="seat.y + seat.height / 2 - 8"
                text-anchor="middle"
                font-size="16"
                font-weight="bold"
                fill="black"
              >{{ seat.workstation_name }}</text>
              <text
                v-if="seat.staff_name"
                :x="seat.x + seat.width / 2"
                :y="seat.y + seat.height / 2 + 18"
                text-anchor="middle"
                font-size="18"
                font-weight="bold"
                fill="black"
              >{{ getLastTwoChars(seat.staff_name) }}</text>
            </g>
          </g>
        </svg>
      </div>

      <!-- 第二页：右半部分（含重叠区域） -->
      <div class="print-page print-page-break">
        <svg
          class="print-svg-page"
          :viewBox="`${(imageWidth || 2000) / 2 - 70} 0 ${(imageWidth || 2000) / 2 + 70} ${imageHeight || 1500}`"
          preserveAspectRatio="xMidYMid meet"
        >
          <!-- 背景图 -->
          <image
            v-if="backgroundImage"
            :href="backgroundImage"
            x="0"
            y="0"
            :width="imageWidth || 2000"
            :height="imageHeight || 1500"
          />

          <!-- 区域（右半部分含重叠） -->
          <g class="print-areas-group">
            <rect
              v-for="area in areas"
              :key="'print-area-page2-' + area.id"
              :x="area.x"
              :y="area.y"
              :width="area.width"
              :height="area.height"
              :fill="area.color"
              fill-opacity="0.1"
              stroke="black"
              stroke-width="2"
            />
          </g>

          <!-- 座位（右半部分含重叠） -->
          <g class="print-seats-group">
            <g
              v-for="seat in seats"
              :key="'print-seat-page2-' + seat.id"
              class="print-seat-group"
            >
              <rect
                :x="seat.x"
                :y="seat.y"
                :width="seat.width"
                :height="seat.height"
                :fill="getPrintSeatColor(seat)"
                stroke="black"
                stroke-width="1"
              />
              <text
                :x="seat.x + seat.width / 2"
                :y="seat.y + seat.height / 2 - 8"
                text-anchor="middle"
                font-size="16"
                font-weight="bold"
                fill="black"
              >{{ seat.workstation_name }}</text>
              <text
                v-if="seat.staff_name"
                :x="seat.x + seat.width / 2"
                :y="seat.y + seat.height / 2 + 18"
                text-anchor="middle"
                font-size="18"
                font-weight="bold"
                fill="black"
              >{{ getLastTwoChars(seat.staff_name) }}</text>
            </g>
          </g>
        </svg>
      </div>
    </div>

    <!-- 座位提示框 -->
    <div
      v-if="tooltipSeat"
      class="seat-tooltip"
      :style="{
        left: tooltipPosition.x + 'px',
        top: tooltipPosition.y + 'px',
        backgroundColor: getSeatTooltipColor(tooltipSeat)
      }"
      @mouseenter="keepTooltipVisible"
      @mouseleave="hideSeatTooltip"
    >
      <div class="tooltip-title">{{ tooltipSeat.workstation_name }}</div>
      <div v-if="tooltipSeat.staff_name" class="tooltip-content">
        <div><strong>员工:</strong> {{ tooltipSeat.staff_name }}</div>
        <div><strong>工号:</strong> {{ tooltipSeat.staff_job_number || '未分配' }}</div>
        <div><strong>部门:</strong> {{ tooltipSeat.department }}</div>
        <div><strong>区域:</strong> {{ getAreaName(tooltipSeat.areaId) }}</div>
      </div>
      <div v-else class="tooltip-content">
        <div>未分配员工</div>
        <div><strong>区域:</strong> {{ getAreaName(tooltipSeat.areaId) }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { seatmarkWorkstationList, seatmarkSaveWorkstations, getAmsFloorsDownList } from '@/api/systemApi/seatmark'
import {
  EexcuteDataSource
} from '@/api/system'

export default {
  name: 'Seatmark',

  data() {
    return {
      // 编辑模式
      currentMode: 'SELECT', // SELECT, DRAG, ADD_SEAT, ADD_AREA, DELETE

      // 图片相关
      backgroundImage: null,
      imageWidth: 0,
      imageHeight: 0,
      backgroundImageChecker: null, // 用于追踪图片加载检查定时器

      // 缩放相关
      scale: 1,

      // 绘图相关
      isDrawing: false,
      drawingStart: { x: 0, y: 0 },
      currentMousePos: { x: 0, y: 0 },

      // 拖动相关 - 添加拖动阻尼因子
      isDragging: false,
      dragStart: { x: 0, y: 0 },
      lastScroll: { left: 0, top: 0 },
      dragDampingFactor: 1.0, // 拖动阻尼系数，值越小拖动越慢

      // 画布位置偏移
      canvasOffset: { x: 0, y: 0 },

      // 惯性滚动相关 - 调整参数
      velocity: { x: 0, y: 0 },
      lastDragTime: 0,
      lastDragPosition: { x: 0, y: 0 },
      inertiaAnimationFrame: null,
      inertiaStrength: 10, // 降低惯性强度，默认值为20

      // 坐标系校正
      yAxisCorrection: 0,

      // 数据
      seats: [],
      areas: [],
      nextSeatId: 1,
      nextAreaId: 1,

      // 选中的元素
      selectedElement: null,

      // 搜索和筛选
      searchQuery: '',
      departmentFilter: '',

      // 部门数据
      departments: [
        { id: 1, name: '人力资源中心', color: '#f56c6c' },
        { id: 2, name: '供应链中心', color: '#409eff' },
        { id: 3, name: '信息技术中心', color: '#67c23a' },
        { id: 4, name: '创新业务中心', color: '#e6a23c' },
        { id: 5, name: '品牌中心', color: '#9966ff' },
        { id: 6, name: '品牌营运中心', color: '#19be6b' },
        { id: 7, name: '商业分析部', color: '#ff9900' },
        { id: 8, name: '对外关系部', color: '#ff5252' },
        { id: 9, name: '总裁办', color: '#00bcd4' },
        { id: 10, name: '战略采购部', color: '#795548' }
      ],

      // 区域类型
      areaTypes: [
        { value: 'office', label: '办公区' },
        { value: 'meeting', label: '会议室' },
        { value: 'relax', label: '休息区' },
        { value: 'pantry', label: '茶水间' },
        { value: 'reception', label: '接待区' }
      ],

      // 数据预览弹窗
      dataPreviewVisible: false,

      // API相关数据
      loading: false,
      pagination: {
        page_no: 1,
        page_size: 1000,
        total: 0
      },

      // 楼层、区域、建筑筛选
      buildingId: null, // 默认建筑ID为1
      floorId: null, // 默认楼层ID为1
      areaId: null,
      workstation_name: null,
      user_name: null,
      // 楼层、建筑列表
      buildings: [],
      floors: [],
      areasFromApi: [],

      // 座位提示框相关
      tooltipSeat: null,
      tooltipPosition: { x: 0, y: 0 },
      tooltipTimer: null,
      amsWorkstationFreeList: [],

      // 添加边界限制相关参数
      containerBounds: { width: 0, height: 0 },
      contentBounds: { width: 0, height: 0 },
      useScrollBarsMode: true, // 始终使用滚动条模式

      // 定位防抖标志
      positioningInProgress: false,

      // 调试显示控制
      showOrigin: false,
      showGrid: false,

      // 环境判断 - 开发/测试环境判断
      isDevelopmentMode: process.env.NODE_ENV !== 'production'
    }
  },

  // 添加计算属性来处理变换
  computed: {
    canvasTransform() {
      return `translate(${this.canvasOffset.x}px, ${this.canvasOffset.y}px) scale(${this.scale})`
    },

    // 已分配座位数量
    assignedSeatsCount() {
      return this.seats.filter(seat => seat.staff_name || seat.employeeName).length
    },

    // 未分配座位数量
    unassignedSeatsCount() {
      return this.seats.length - this.assignedSeatsCount
    },

    activeDepartments() {
      return this.departments.filter(dept => this.seats.some(seat => seat.departmentId === dept.id))
    },

    // 打印分割点
    printSplitPoint() {
      return this.findSplitPoint()
    }
  },

  watch: {
    // 监听楼层变化，自动加载对应的平面图
    floorId(newVal) {
      if (newVal) {
        this.loadFloorPlan(newVal)
      }
    },

    // 监听屏幕尺寸变化，调整坐标系修正
    '$el.clientHeight'() {
      this.calculateYAxisCorrection()
    }
  },

  created() {
    // 环境信息日志
    console.log(`🔧 工位地图环境模式: ${this.isDevelopmentMode ? '开发/测试环境' : '生产环境'}`)
    if (this.isDevelopmentMode) {
      console.log('🛠️ 调试工具已启用：定位调试、坐标记录、画布控制等功能可用')
    } else {
      console.log('🚀 生产环境模式：调试工具已隐藏，仅显示核心功能')
    }
    // 获取建筑列表
    this.fetchBuildings()
    // 先获取楼层信息
    this.fetchFloors()
    // 然后获取区域列表
    this.fetchAreas(this.floorId)
    // 最后加载默认楼层的平面图
    this.$nextTick(() => {
      this.loadFloorPlan(this.floorId)
    })
  },

  mounted() {
    // 加载工位列表
    this.getWorkstationList()
    // 添加窗口大小变化监听
    window.addEventListener('resize', this.handleResize)
    // 添加鼠标滚轮事件处理
    if (this.$refs.canvasContainer) {
      this.$refs.canvasContainer.addEventListener('wheel', this.handleWheel, { passive: false })
    }

    // 一定要确保在挂载后执行重置缩放，无论图片是否加载完成
    this.$nextTick(() => {
      // 强制重置缩放
      this.forceResetZoom()
    })
  },

  beforeDestroy() {
    // 移除窗口大小变化监听
    window.removeEventListener('resize', this.handleResize)
    // 移除鼠标滚轮事件处理
    if (this.$refs.canvasContainer) {
      this.$refs.canvasContainer.removeEventListener('wheel', this.handleWheel)
    }

    // 清理触摸事件和动画
    if (this.$refs.canvasContainer) {
      const container = this.$refs.canvasContainer
      container.removeEventListener('touchstart', this.handleTouchStart)
      container.removeEventListener('touchmove', this.handleTouchMove)
      container.removeEventListener('touchend', this.handleTouchEnd)
    }

    this.stopInertia()
    this.stopAnimation()

    // 移除边界计算监听
    window.removeEventListener('resize', this.calculateBounds)

    // 清理可能存在的图片加载检查器
    if (this.backgroundImageChecker) {
      clearInterval(this.backgroundImageChecker)
      this.backgroundImageChecker = null
    }
  },

  methods: {
    /**
     * @description: 根据楼层ID获取特定的缩放比例
     */
    getFloorSpecificScale(floorId) {
      switch (floorId) {
      case 1:
        return 1 // floorId=1 使用比例 1
      case 2:
        return 1.8 // floorId=2 使用比例 1.8，显示更大的工位
      case 3:
        return 1.8 // floorId=3 使用比例 1.8，显示更大的工位
      default:
        return 1 // 默认比例为1
      }
    },

    /**
     * @description: 根据楼层ID获取特定的位置偏移
     */
    getFloorSpecificOffset(floorId) {
      switch (floorId) {
      case 1:
        return { x: 0, y: 0 } // 楼层1定位到左上角
      case 2:
        return { x: 371, y: 204 } // 楼层2 - 记录于 2025/6/11 00:41:39
      case 3:
        return { x: 449, y: 207 } // 楼层3 - 记录于 2025/6/11 00:43:41
      default:
        return { x: 0, y: 0 } // 默认定位到左上角
      }
    },

    /**
     * @description: 调试用 - 测试不同的偏移值
     */
    testOffset(floorId, offsetX, offsetY) {
      console.log(`测试楼层 ${floorId} 偏移值: x=${offsetX}, y=${offsetY}`)

      const container = this.$refs.canvasContainer
      if (container && this.imageWidth && this.imageHeight) {
        container.scrollTo({
          left: (this.imageWidth / 2) * this.scale - container.clientWidth / 2 + offsetX,
          top: (this.imageHeight / 2) * this.scale - container.clientHeight / 2 + offsetY,
          behavior: 'smooth'
        })

        console.log(`当前视图位置: left=${container.scrollLeft}, top=${container.scrollTop}`)
        console.log(`容器尺寸: width=${container.clientWidth}, height=${container.clientHeight}`)
        console.log(`图片尺寸(缩放后): width=${this.imageWidth * this.scale}, height=${this.imageHeight * this.scale}`)
      }
    },

    /**
     * @description: 获取当前视图的详细位置信息并记录适合的偏移坐标
     */
    getCurrentViewInfo() {
      const container = this.$refs.canvasContainer
      if (container && this.imageWidth && this.imageHeight) {
        // 获取该楼层应该有的特定缩放比例
        const floorSpecificScale = this.getFloorSpecificScale(this.floorId)

        // 使用楼层特定缩放比例计算原始坐标
        const originalX = Math.round(container.scrollLeft / floorSpecificScale)
        const originalY = Math.round(container.scrollTop / floorSpecificScale)

        // 也计算基于当前缩放的坐标作为参考
        const currentOriginalX = Math.round(container.scrollLeft / this.scale)
        const currentOriginalY = Math.round(container.scrollTop / this.scale)

        const info = {
          楼层: this.floorId,
          '当前缩放比例': this.scale,
          '楼层特定缩放比例': floorSpecificScale,
          当前滚动位置: { left: container.scrollLeft, top: container.scrollTop },
          '📍 推荐原始坐标(楼层特定缩放)': { x: originalX, y: originalY },
          '参考原始坐标(当前缩放)': { x: currentOriginalX, y: currentOriginalY },
          容器尺寸: { width: container.clientWidth, height: container.clientHeight },
          当前设置的偏移: this.getFloorSpecificOffset(this.floorId)
        }

        console.table(info)

        // 生成可以直接复制粘贴的代码
        const codeSnippet = `
// 将以下代码复制到 getFloorSpecificOffset 方法中：
case ${this.floorId}:
  return { x: ${originalX}, y: ${originalY} } // 楼层${this.floorId}定位到(${originalX}, ${originalY})
        `

        console.log('%c📋 复制以下代码到 getFloorSpecificOffset 方法：', 'color: #007aff; font-weight: bold; font-size: 14px;')
        console.log(codeSnippet)

        // 提示缩放比例差异
        const scaleWarning = this.scale !== floorSpecificScale
          ? `<p style="color: #ff6b35; font-weight: bold;">⚠️ 注意：当前缩放比例(${this.scale})与楼层设定比例(${floorSpecificScale})不同</p>`
          : ''

        // 弹窗显示坐标信息
        this.$alert(`
<div style="text-align: left;">
  <h3>📍 当前视图位置信息</h3>
  <p><strong>楼层：</strong>${this.floorId}</p>
  <p><strong>推荐原始坐标：</strong>x: ${originalX}, y: ${originalY}</p>
  <p><strong>当前滚动位置：</strong>left: ${container.scrollLeft}, top: ${container.scrollTop}</p>
  <p><strong>当前缩放比例：</strong>${this.scale}</p>
  <p><strong>楼层特定缩放比例：</strong>${floorSpecificScale}</p>
  ${scaleWarning}
  <hr/>
  <h4>🔧 更新代码：</h4>
  <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-size: 12px;">case ${this.floorId}:
  return { x: ${originalX}, y: ${originalY} }</pre>
  <p style="color: #666; font-size: 12px;">推荐使用上面的坐标（基于楼层特定缩放计算）</p>
</div>
        `, '位置记录', {
          confirmButtonText: '我知道了',
          dangerouslyUseHTMLString: true,
          customClass: 'position-info-dialog'
        })

        return info
      }
    },

    /**
     * @description: 获取可用工位列表
     */
    async getWorkstationList() {
      try {
        const res = await EexcuteDataSource({
          data_source_code: 'GetAmsWorkstationFreeList'
        })

        if (+res.data.res_status_code === 0) {
          this.amsWorkstationFreeList = res.data.res_content || []
        } else {
          this.$message.error(res.data.res_message || '获取工位列表失败')
        }
      } catch (error) {
        console.error('获取工位列表失败:', error)
        this.$message.error('获取工位列表失败')
      }
    },
    // 处理窗口大小变化
    handleResize() {
      if (this.backgroundImage) {
        this.adjustCanvasSize()
        this.calculateYAxisCorrection()
      }
    },

    // 添加搜索/筛选方法
    filterSeats() {
      // 只执行搜索，不改变缩放比例
      this.fetchWorkstations()
    },

    // 重置缩放
    resetZoom() {
      console.log('执行resetZoom')

      // 如果图片还没加载完成，设置检查器等待图片加载
      if (!this.backgroundImage || !this.imageWidth || !this.imageHeight) {
        console.log('图片未加载完成，设置检查器等待')
        // 清除可能存在的旧检查器
        if (this.backgroundImageChecker) {
          clearInterval(this.backgroundImageChecker)
        }

        // 设置新的检查器
        this.backgroundImageChecker = setInterval(() => {
          if (this.backgroundImage && this.imageWidth && this.imageHeight) {
            console.log('图片加载完成，执行forceResetZoom')
            this.forceResetZoom()
            clearInterval(this.backgroundImageChecker)
            this.backgroundImageChecker = null
          }
        }, 300) // 每300ms检查一次

        // 设置超时，避免无限检查
        setTimeout(() => {
          if (this.backgroundImageChecker) {
            clearInterval(this.backgroundImageChecker)
            this.backgroundImageChecker = null
            console.log('检查超时，取消等待图片加载')
          }
        }, 10000) // 最多等待10秒

        return
      }

      // 重置缩放比例为1
      this.scale = 1
      this.applyScale()

      // 重置后自动滚动到中心位置
      const container = this.$refs.canvasContainer
      if (container && this.imageWidth && this.imageHeight) {
        // 使用setTimeout确保DOM更新后再滚动
        setTimeout(() => {
          console.log('重置缩放: 滚动到中心', this.imageWidth, this.imageHeight)
          container.scrollTo({
            left: (this.imageWidth / 2) - container.clientWidth / 2,
            top: (this.imageHeight / 2) - container.clientHeight / 2,
            behavior: 'smooth'
          })
        }, 50)
      } else {
        console.log('重置缩放: 容器或图像尺寸不可用', container, this.imageWidth, this.imageHeight)
      }
    },

    // 应用缩放 - 优化版本
    applyScale() {
      const svgCanvas = this.$refs.svgCanvas
      if (svgCanvas) {
        // 保持当前位移，只更新缩放
        svgCanvas.style.transform = `translate(${this.canvasOffset.x}px, ${this.canvasOffset.y}px) scale(${this.scale})`
      }
    },

    // 放大
    zoomIn() {
      // 改为更小的增量使缩放更平滑
      const newScale = Math.min(this.scale * 1.05, 3.0) // 从1.1改为1.05，使放大更平滑

      if (this.useScrollBarsMode) {
        // 记住当前滚动中心点
        const container = this.$refs.canvasContainer
        const centerX = container.scrollLeft + container.clientWidth / 2
        const centerY = container.scrollTop + container.clientHeight / 2

        // 应用新比例
        this.scale = newScale
        this.applyTransform()

        // 调整滚动位置使缩放中心保持不变
        this.$nextTick(() => {
          const newCenterX = centerX * 1.05 // 修改为1.05匹配缩放比例
          const newCenterY = centerY * 1.05 // 修改为1.05匹配缩放比例
          container.scrollLeft = newCenterX - container.clientWidth / 2
          container.scrollTop = newCenterY - container.clientHeight / 2
        })
      } else {
        this.animateTo(this.canvasOffset.x, this.canvasOffset.y, newScale)
      }
    },

    // 缩小
    zoomOut() {
      // 改为更小的缩减使缩放更平滑
      const newScale = Math.max(this.scale / 1.05, 0.3) // 从1.1改为1.05，使缩小更平滑

      if (this.useScrollBarsMode) {
        // 记住当前滚动中心点
        const container = this.$refs.canvasContainer
        const centerX = container.scrollLeft + container.clientWidth / 2
        const centerY = container.scrollTop + container.clientHeight / 2

        // 应用新比例
        this.scale = newScale
        this.applyTransform()

        // 调整滚动位置使缩放中心保持不变
        this.$nextTick(() => {
          const newCenterX = centerX / 1.05 // 修改为1.05匹配缩放比例
          const newCenterY = centerY / 1.05 // 修改为1.05匹配缩放比例
          container.scrollLeft = newCenterX - container.clientWidth / 2
          container.scrollTop = newCenterY - container.clientHeight / 2
        })
      } else {
        this.animateTo(this.canvasOffset.x, this.canvasOffset.y, newScale)
      }
    },

    // 自适应屏幕
    fitToScreen() {
      if (this.seats.length > 0) {
        this.positionSeatsToTop()
      } else {
        // 如果没有座位，则适应窗口大小
        this.adaptToWindow()
      }
    },

    // 适应窗口大小
    adaptToWindow() {
      const container = this.$refs.canvasContainer
      if (!container || !this.imageWidth || !this.imageHeight) return

      const containerWidth = container.clientWidth
      const containerHeight = container.clientHeight

      // 计算适合容器的缩放比例
      const scaleX = containerWidth / this.imageWidth
      const scaleY = containerHeight / this.imageHeight

      // 选择较大的缩放比例，确保图像充满视图
      const windowScale = Math.max(scaleX, scaleY) * 0.95 // 乘以0.95留出一些边距

      // 设置缩放
      this.scale = Math.max(0.5, Math.min(1.5, windowScale)) // 允许稍大的缩放范围
      this.applyScale()

      // 滚动到图像中心
      setTimeout(() => {
        container.scrollTo({
          left: (this.imageWidth / 2) * this.scale - containerWidth / 2,
          top: (this.imageHeight / 2) * this.scale - containerHeight / 2,
          behavior: 'smooth'
        })
      }, 100)
    },

    // 加载楼层平面图 - 最终版本：直接定位到指定坐标
    loadFloorPlan(floorId) {
      this.loading = true
      const imagePath = `/static/jinjia${floorId}.png`

      const img = new Image()
      img.onload = () => {
        this.backgroundImage = imagePath
        this.imageWidth = img.width
        this.imageHeight = img.height

        console.log(`图像加载完成 - 楼层: ${floorId}, 宽度: ${this.imageWidth}, 高度: ${this.imageHeight}`)

        const floorScale = this.getFloorSpecificScale(floorId)
        console.log(`为楼层 ${floorId} 设置缩放比例: ${floorScale}`)

        this.$nextTick(() => {
          this.adjustCanvasSize()
          // 图片加载完成，缩放和定位将由 fetchWorkstations 中的 applyFloorPositioning 统一处理
        })

        this.loading = false
        this.fetchWorkstations()
      }

      img.onerror = () => {
        console.error('加载平面图失败', imagePath)
        this.$message.error('加载平面图失败')
        this.loading = false
      }

      img.src = imagePath
    },

    // 调整SVG画布大小以匹配容器
    adjustCanvasSize() {
      const svgCanvas = this.$refs.svgCanvas
      const container = this.$refs.canvasContainer

      if (svgCanvas && container) {
        // 设置固定的SVG尺寸
        const containerWidth = container.clientWidth
        const containerHeight = container.clientHeight

        // 保存原始视图框
        const originalViewBox = svgCanvas.getAttribute('viewBox')

        // 设置SVG画布为容器的大小
        svgCanvas.setAttribute('width', containerWidth)
        svgCanvas.setAttribute('height', containerHeight)

        // 如果是首次加载，设置初始视图框
        if (!originalViewBox || originalViewBox === `0 0 ${containerWidth} ${containerHeight}`) {
          // 创建一个足够大的画布，确保能容纳所有座位
          const canvasWidth = Math.max(containerWidth, this.imageWidth || 2000)
          const canvasHeight = Math.max(containerHeight, this.imageHeight || 2000)
          svgCanvas.setAttribute('viewBox', `0 0 ${canvasWidth} ${canvasHeight}`)

          // 移除默认的居中滚动，让 applyFloorPositioning 统一处理定位
          // 不再在这里设置初始缩放和位置，避免干扰楼层特定的定位逻辑
        }

        // 背景图使用完全填充方式
        if (this.backgroundImage) {
          const img = svgCanvas.querySelector('image')
          if (img) {
            // 使背景图尺寸与视图框匹配，而不是容器尺寸
            const viewBox = svgCanvas.getAttribute('viewBox').split(' ').map(Number)
            if (viewBox.length === 4) {
              img.setAttribute('width', viewBox[2])
              img.setAttribute('height', viewBox[3])
            }
          }
        }
      }
    },

    // 获取建筑列表
    fetchBuildings() {
      // 这里需要补充获取建筑列表的API调用
      // 示例代码，实际实现需要根据真实API调整
      EexcuteDataSource({
        data_source_code: 'AmsWorkBuildingsModule',
        data: {
          building_id: this.buildingId
        }
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.buildings = response.data.res_content || []
        } else {
          this.$message.error(response.data.res_message || '获取建筑列表失败')
        }
      })
    },

    // 根据建筑ID获取楼层列表
    fetchFloors(buildingId) {
      // if (!buildingId) return

      this.loading = true
      getAmsFloorsDownList({
        building_id: buildingId,
        data_source_code: 'GetAmsFloorsDownList'
      })
        .then(response => {
          this.loading = false
          if (+response.data.res_status_code === 0) {
            this.floors = response.data.res_content || []
            console.log(this.floors)
          } else {
            this.$message.error(response.data.res_message || '获取楼层列表失败')
          }
        })
        .catch(error => {
          this.loading = false
          this.$message.error('获取楼层列表失败: ' + error.message)
        })
    },

    // 获取区域列表
    fetchAreas(floorId) {
      if (!floorId) return

      this.loading = true
      // 示例代码，实际实现需要根据真实API调整
      seatmarkWorkstationList({
        floor_id: floorId
      })
        .then(response => {
          this.loading = false
          if (response.data.res_status_code === 0) {
            this.areasFromApi = response.data.res_content || []
          } else {
            this.$message.error(response.data.res_message || '获取区域列表失败')
          }
        })
        .catch(error => {
          this.loading = false
          this.$message.error('获取区域列表失败: ' + error.message)
        })
    },

    // 获取工位列表数据
    fetchWorkstations() {
      if (!this.floorId) {
        return // 如果没有选择楼层，不获取数据
      }

      this.loading = true

      // 构造请求参数
      const requestData = {
        direction: 'DESC',
        DocModel: 'AmsWorkstationModule',
        order_by: 'id',
        page_no: this.pagination.page_no,
        page_size: this.pagination.page_size,
        Query: {
          area_id: this.area_id || undefined,
          building_id: this.buildingId || undefined,
          floor_id: this.floorId,
          userId: undefined,
          workstation_name: this.workstation_name || undefined,
          user_name: this.user_name || undefined,
          workstationId: undefined
        },
        queryName: 'GetAmsWorkstationList'
      }

      // 调用API获取数据
      seatmarkWorkstationList(requestData)
        .then(response => {
          this.loading = false
          if (+response.data.res_status_code === 0) {
            // 更新分页信息
            this.pagination.total = response.data.res_content.total || 0

            // 清空现有座位数据
            this.seats = []

            // 将API返回的工位数据转换为座位数据
            const workstations = response.data.res_content.data_list || []
            workstations.forEach((workstation, index) => {
              // 为工位创建一个默认大小（如果API没有返回宽高）
              const width = workstation.width || 50
              const height = workstation.height || 50

              this.seats.push({
                id: workstation.id || this.nextSeatId++,
                x: this.formatCoordinates(workstation.x || 0),
                y: this.formatCoordinates(workstation.y || 0),
                width: width,
                height: height,
                seatNumber: workstation.name || `S${index + 1}`,
                employeeName: workstation.user_name || '',
                employeeId: workstation.user_id || '',
                departmentId: workstation.department_id || '',
                areaId: workstation.area_id || '',
                highlighted: false,
                isFromAPI: true, // 标记这是从API回显的工位
                staff_name: workstation.staff_name || '',
                workstation_name: workstation.workstation_name || '',
                staff_job_number: workstation.staff_job_number || '',
                department: workstation.department || '',
                department_id: workstation.department_id || '',
                department_style: workstation.department_style || '',
                // 保存原始数据，便于后续保存
                originalData: { ...workstation }
              })

              // 打印第一个座位数据用于调试
              if (index === 0) {
                console.log('第一个座位数据:', this.seats[0])
              }
            })

            // 数据加载完成后统一执行精确定位
            this.$nextTick(() => {
              this.applyFloorPositioning()
            })
          } else {
            this.$message.error(response.data.res_message || '获取工位列表失败')
          }
        })
        .catch(error => {
          this.loading = false
          this.$message.error('获取工位列表失败: ' + error.message)
        })
    },

    // 将工位区域定位到画布顶点，充分利用画布空间
    positionSeatsToTop() {
      if (this.seats.length === 0) {
        console.log('没有工位数据，跳过居中定位')
        return
      }

      // 计算所有座位的边界
      let minX = Infinity
      let minY = Infinity
      let maxX = -Infinity
      let maxY = -Infinity

      this.seats.forEach(seat => {
        minX = Math.min(minX, seat.x)
        minY = Math.min(minY, seat.y)
        maxX = Math.max(maxX, seat.x + seat.width)
        maxY = Math.max(maxY, seat.y + seat.height)
      })

      // 添加边距
      minX -= 50
      minY -= 50
      maxX += 50
      maxY += 50

      // 获取容器尺寸
      const container = this.$refs.canvasContainer
      if (!container) return

      // const containerWidth = container.clientWidth
      // const containerHeight = container.clientHeight

      // 将工位区域定位到画布顶点（左上角），充分利用画布空间
      const leftX = minX
      const topY = minY

      console.log(`定位到画布顶点: 工位区域左上角(${leftX}, ${topY})，当前缩放: ${this.scale}`)

      // 定位到左上角，不修改缩放比例
      setTimeout(() => {
        container.scrollTo({
          left: leftX * this.scale,
          top: topY * this.scale,
          behavior: 'smooth'
        })
      }, 100)
    },

    // 保存工位数据
    saveWorkstations() {
      if (this.seats.length === 0) {
        this.$message.warning('没有座位数据可保存')
        return
      }

      this.loading = true

      // 确保每个座位都有楼层ID
      const workstations = this.seats.map(seat => {
        return {
          floor_id: this.floorId || 1,
          workstation_name: seat.name || seat.seatNumber,
          x: this.formatCoordinates(seat.x),
          y: this.formatCoordinates(seat.y),
          id: seat.id || seat.originalData ? seat.originalData.id : undefined,
          area_id: seat.areaId || undefined,
          user_id: seat.employeeId || undefined,
          department_id: seat.departmentId || undefined
        }
      })

      // 调用API保存数据
      seatmarkSaveWorkstations(workstations)
        .then(response => {
          this.loading = false
          if (+response.data.res_status_code === 0) {
            this.$message.success('保存成功')
            // 保存成功后重新获取数据
            this.fetchWorkstations()
          } else {
            this.$message.error(response.data.res_message || '保存失败')
          }
        })
        .catch(error => {
          this.loading = false
          this.$message.error('保存失败: ' + error.message)
        })
    },

    // ===== 编辑模式 =====
    setMode(mode) {
      this.currentMode = mode
      if (mode !== 'SELECT') {
        this.cancelSelection()
      }

      // 停止任何惯性滚动
      this.stopInertia()
      this.stopAnimation()

      // 如果是拖拽模式，确保使用滚动条模式
      if (mode === 'DRAG') {
        document.body.style.cursor = 'grab'
        // 确保初始化滚动条模式
        this.useScrollBarsMode = true
        this.$nextTick(() => {
          this.initScrollBarsMode()
        })
      } else {
        document.body.style.cursor = ''
      }
    },

    // 新的容器鼠标事件处理器
    handleContainerMouseDown(e) {
      // 防止事件冒泡和默认行为
      if (e.target.closest('.canvas-controls') || e.target.closest('.el-button')) {
        return // 如果点击的是控制按钮，不处理拖拽
      }

      // 在拖拽模式下，直接开始拖拽
      if (this.currentMode === 'DRAG' || e.button === 1 || e.button === 2 || e.ctrlKey || e.metaKey) {
        e.preventDefault()
        this.startDragging(e)
        return
      }

      if (this.currentMode === 'SELECT' || this.currentMode === 'DELETE') return

      // 开始绘制
      this.isDrawing = true
      const point = this.clientToSVGPoint(e.clientX, e.clientY)
      this.drawingStart = { x: point.x, y: point.y }
      this.currentMousePos = { x: point.x, y: point.y }
    },

    handleContainerMouseMove(e) {
      // 如果正在拖动，处理拖动
      if (this.isDragging) {
        e.preventDefault()
        this.doDragging(e)
        return
      }

      if (!this.isDrawing) return

      // 绘制模式
      const point = this.clientToSVGPoint(e.clientX, e.clientY)
      this.currentMousePos = { x: point.x, y: point.y }
    },

    handleContainerMouseUp(e) {
      // 如果正在拖动，结束拖动
      if (this.isDragging) {
        this.stopDragging()
        return
      }

      if (!this.isDrawing) return

      // 完成绘制
      const point = this.clientToSVGPoint(e.clientX, e.clientY)
      const x = Math.min(this.drawingStart.x, point.x)
      const y = Math.min(this.drawingStart.y, point.y)
      const width = Math.abs(point.x - this.drawingStart.x)
      const height = Math.abs(point.y - this.drawingStart.y)

      // 只有在有最小尺寸的情况下才创建元素
      if (width > 10 && height > 10) {
        if (this.currentMode === 'ADD_SEAT') {
          this.addSeat(x, y, width, height)
        } else if (this.currentMode === 'ADD_AREA') {
          this.addArea(x, y, width, height)
        }
      }

      this.isDrawing = false
    },

    handleContainerMouseLeave() {
      // 当鼠标离开容器，要么停止拖动要么停止绘制
      if (this.isDragging) {
        this.stopDragging()
      }
      this.isDrawing = false
    },

    // 处理容器滚轮事件
    handleContainerWheel(e) {
      // 缩放处理
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault() // 阻止默认的滚动行为

        // 确定缩放方向
        const delta = e.deltaY || e.detail || e.wheelDelta

        // 缩放比例改变 (delta < 0 表示向上滚动，放大)
        // 使用更平滑的缩放因子
        const scaleFactor = delta < 0 ? 1.03 : 0.97 // 从1.05/0.95改为更平滑的缩放系数

        // 限制缩放范围
        const newScale = Math.max(0.3, Math.min(3.0, this.scale * scaleFactor))

        if (newScale !== this.scale) {
          // 计算新的偏移量，保持鼠标位置不变
          const containerWidth = this.$refs.canvasContainer.clientWidth
          const containerHeight = this.$refs.canvasContainer.clientHeight

          const oldScale = this.scale
          const scaleRatio = newScale / oldScale

          // 保持鼠标指向的点在缩放后仍然指向同一位置
          const mouseX = e.clientX - containerWidth / 2
          const mouseY = e.clientY - containerHeight / 2

          const newOffsetX = scaleRatio * (this.canvasOffset.x - mouseX) + mouseX
          const newOffsetY = scaleRatio * (this.canvasOffset.y - mouseY) + mouseY

          // 使用动画平滑过渡到新的缩放比例和位置
          this.animateTo(newOffsetX, newOffsetY, newScale, 150) // 快速动画150ms
        }
      }
    },

    // 触摸事件处理
    handleTouchStart(e) {
      if (e.touches.length === 1) {
        // 单指触摸处理为拖拽
        e.preventDefault()

        const touch = e.touches[0]
        const simulatedEvent = {
          clientX: touch.clientX,
          clientY: touch.clientY,
          preventDefault: () => e.preventDefault()
        }

        if (this.currentMode === 'DRAG') {
          this.startDragging(simulatedEvent)
        }
      } else if (e.touches.length === 2) {
        // 双指触摸处理为缩放
        e.preventDefault()
        this.handlePinchStart(e)
      }
    },

    handleTouchMove(e) {
      if (e.touches.length === 1 && this.isDragging) {
        e.preventDefault()

        const touch = e.touches[0]
        const simulatedEvent = {
          clientX: touch.clientX,
          clientY: touch.clientY,
          preventDefault: () => e.preventDefault()
        }

        this.doDragging(simulatedEvent)
      } else if (e.touches.length === 2) {
        e.preventDefault()
        this.handlePinchMove(e)
      }
    },

    handleTouchEnd(e) {
      if (this.isDragging) {
        this.stopDragging()
      }

      if (this.isPinching) {
        this.handlePinchEnd(e)
      }
    },

    // 触摸缩放相关
    handlePinchStart(e) {
      this.isPinching = true
      this.stopInertia()

      const touches = e.touches
      this.pinchInitialDistance = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      )
      this.pinchInitialScale = this.scale

      // 计算缩放中心点
      this.pinchCenter = {
        x: (touches[0].clientX + touches[1].clientX) / 2,
        y: (touches[0].clientY + touches[1].clientY) / 2
      }
    },

    handlePinchMove(e) {
      if (!this.isPinching) return

      const touches = e.touches
      const currentDistance = Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      )

      // 计算新的缩放比例
      const scaleFactor = currentDistance / this.pinchInitialDistance
      let newScale = this.pinchInitialScale * scaleFactor

      // 限制缩放范围
      newScale = Math.max(0.3, Math.min(3.0, newScale))

      // 更新缩放中心点
      const newCenter = {
        x: (touches[0].clientX + touches[1].clientX) / 2,
        y: (touches[0].clientY + touches[1].clientY) / 2
      }

      // 计算中心点的偏移
      const deltaX = newCenter.x - this.pinchCenter.x
      const deltaY = newCenter.y - this.pinchCenter.y

      // 应用缩放和平移
      this.scale = newScale
      this.canvasOffset.x += deltaX
      this.canvasOffset.y += deltaY
      this.pinchCenter = newCenter

      // 应用变换
      this.applyTransform()
    },

    handlePinchEnd(e) {
      this.isPinching = false
    },

    // 开始拖动 - 增强版
    startDragging(e) {
      this.isDragging = true
      this.dragStart = {
        x: e.clientX,
        y: e.clientY
      }

      // 停止所有动画
      this.stopInertia()
      this.stopAnimation()

      // 记录拖动开始时间和位置（用于计算速度）
      this.lastDragTime = Date.now()
      this.lastDragPosition = { ...this.dragStart }

      // 更新鼠标样式和SVG类
      document.body.style.cursor = 'grabbing'
      const svgCanvas = this.$refs.svgCanvas
      if (svgCanvas) {
        svgCanvas.classList.add('dragging')
      }
    },

    // 执行拖动 - 增强版
    doDragging(e) {
      if (!this.isDragging) return

      // 计算拖动距离
      const dx = e.clientX - this.dragStart.x
      const dy = e.clientY - this.dragStart.y

      // 应用阻尼系数，降低敏感度
      const dampedDx = dx * this.dragDampingFactor
      const dampedDy = dy * this.dragDampingFactor

      if (this.useScrollBarsMode) {
        // 滚动条模式 - 直接操作容器的滚动位置
        const container = this.$refs.canvasContainer
        if (container) {
          container.scrollLeft -= dampedDx
          container.scrollTop -= dampedDy

          // 更新拖动起点
          this.dragStart = { x: e.clientX, y: e.clientY }
        }
        return
      }

      // Transform模式 - 应用边界限制
      // 计算拖动速度（用于惯性）
      const now = Date.now()
      const timeDelta = now - this.lastDragTime

      if (timeDelta > 0) {
        // 使用加权平均计算速度，使运动更流畅
        const currentVelocityX = (e.clientX - this.lastDragPosition.x) / timeDelta * this.inertiaStrength
        const currentVelocityY = (e.clientY - this.lastDragPosition.y) / timeDelta * this.inertiaStrength

        // 加权平均：保留80%的上一次速度，加上20%的新速度
        this.velocity.x = this.velocity.x * 0.8 + currentVelocityX * 0.2
        this.velocity.y = this.velocity.y * 0.8 + currentVelocityY * 0.2

        this.lastDragTime = now
        this.lastDragPosition = { x: e.clientX, y: e.clientY }
      }

      // 计算新的偏移量
      const newOffsetX = this.canvasOffset.x + dampedDx
      const newOffsetY = this.canvasOffset.y + dampedDy

      // 更新拖动起点
      this.dragStart = { x: e.clientX, y: e.clientY }

      // 使用requestAnimationFrame优化性能
      requestAnimationFrame(() => {
        this.canvasOffset = { x: newOffsetX, y: newOffsetY }
        this.applyTransform()
      })
    },

    // 停止拖动 - 增强版
    stopDragging() {
      if (!this.isDragging) return

      this.isDragging = false

      // 恢复鼠标样式
      document.body.style.cursor = this.currentMode === 'DRAG' ? 'grab' : ''

      const svgCanvas = this.$refs.svgCanvas
      if (svgCanvas) {
        svgCanvas.classList.remove('dragging')
      }

      // 滚动条模式下不应用惯性
      if (!this.useScrollBarsMode) {
        // 计算惯性
        const speed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.y * this.velocity.y)
        if (speed > 0.5) {
          this.applyInertia()
        }
      }
    },

    // 应用惯性 - 增强版
    applyInertia() {
      // 更加精细的惯性效果
      const friction = 0.92 // 增大摩擦系数，减少滑行距离
      const minSpeed = 0.5 // 停止惯性的最小速度

      // 限制初始速度，防止过大
      const maxInitialSpeed = 30
      const currentSpeed = Math.sqrt(this.velocity.x * this.velocity.x + this.velocity.y * this.velocity.y)

      if (currentSpeed > maxInitialSpeed) {
        const scaleFactor = maxInitialSpeed / currentSpeed
        this.velocity.x *= scaleFactor
        this.velocity.y *= scaleFactor
      }

      // 创建一个闭包，保留开始时间
      const startTime = Date.now()
      const startVelocity = { ...this.velocity }
      const startOffset = { ...this.canvasOffset }

      const applyStep = () => {
        // 计算时间增量
        const elapsed = Date.now() - startTime
        const timeRatio = Math.min(1, elapsed / 800) // 减少衰减时间到800ms

        // 计算当前速度（随时间衰减）
        const currentFriction = Math.pow(friction, elapsed / 16) // 基于16ms帧率计算摩擦
        const currentVelocity = {
          x: startVelocity.x * currentFriction,
          y: startVelocity.y * currentFriction
        }

        // 计算新的位置
        const newOffset = {
          x: startOffset.x + startVelocity.x * (1 - currentFriction) / (1 - friction),
          y: startOffset.y + startVelocity.y * (1 - currentFriction) / (1 - friction)
        }

        // 应用新的位置
        this.canvasOffset = newOffset
        this.applyTransform()

        // 更新速度
        this.velocity = currentVelocity

        // 如果速度足够小，停止动画
        const speed = Math.sqrt(currentVelocity.x * currentVelocity.x + currentVelocity.y * currentVelocity.y)
        if (speed < minSpeed || timeRatio >= 1) {
          this.stopInertia()
          return
        }

        // 继续惯性
        this.inertiaAnimationFrame = requestAnimationFrame(applyStep)
      }

      // 开始惯性
      this.inertiaAnimationFrame = requestAnimationFrame(applyStep)
    },

    // 停止惯性
    stopInertia() {
      if (this.inertiaAnimationFrame) {
        cancelAnimationFrame(this.inertiaAnimationFrame)
        this.inertiaAnimationFrame = null
      }
      this.velocity = { x: 0, y: 0 }
    },

    // 动画到指定位置和缩放
    animateTo(x, y, scale, duration = 300) {
      // 停止当前所有动画
      this.stopInertia()
      this.stopAnimation()

      // 设置动画参数
      this.animating = true
      this.animationStart = {
        x: this.canvasOffset.x,
        y: this.canvasOffset.y,
        scale: this.scale
      }
      this.animationTarget = { x, y, scale }
      this.animationDuration = duration
      this.animationStartTime = Date.now()

      // 开始动画
      const animate = () => {
        const elapsed = Date.now() - this.animationStartTime
        const progress = Math.min(1, elapsed / this.animationDuration)

        // 使用贝塞尔曲线进行缓动
        const easedProgress = this.easeOutCubic(progress)

        // 计算当前位置和缩放
        const currentX = this.animationStart.x + (this.animationTarget.x - this.animationStart.x) * easedProgress
        const currentY = this.animationStart.y + (this.animationTarget.y - this.animationStart.y) * easedProgress
        const currentScale = this.animationStart.scale + (this.animationTarget.scale - this.animationStart.scale) * easedProgress

        // 应用变换
        this.canvasOffset = { x: currentX, y: currentY }
        this.scale = currentScale
        this.applyTransform()

        // 检查动画是否完成
        if (progress < 1) {
          this.animationFrame = requestAnimationFrame(animate)
        } else {
          this.stopAnimation()
        }
      }

      this.animationFrame = requestAnimationFrame(animate)
    },

    // 停止动画
    stopAnimation() {
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame)
        this.animationFrame = null
      }
      this.animating = false
    },

    // 缓动函数 - 类似苹果的平滑体验
    easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3)
    },

    // 应用变换到SVG元素
    applyTransform() {
      const svgCanvas = this.$refs.svgCanvas
      if (!svgCanvas) return

      // 应用变换
      svgCanvas.style.transform = `translate(${this.canvasOffset.x}px, ${this.canvasOffset.y}px) scale(${this.scale})`

      // 如果使用滚动条模式，自动调整内容大小
      if (this.useScrollBarsMode) {
        const container = this.$refs.canvasContainer
        if (container && this.imageWidth && this.imageHeight) {
          // 设置内容尺寸，确保滚动条正确显示
          svgCanvas.style.width = `${this.imageWidth * this.scale}px`
          svgCanvas.style.height = `${this.imageHeight * this.scale}px`
        }
      }
    },

    // ===== 元素添加 =====
    addSeat(x, y, width, height) {
      // 保留两位小数
      const roundedX = parseFloat(x.toFixed(2))
      const roundedY = parseFloat(y.toFixed(2))

      // 检查这个座位是否在某个区域内
      let containingArea = null
      for (const area of this.areas) {
        if (
          roundedX >= area.x &&
          roundedX + width <= area.x + area.width &&
          roundedY >= area.y &&
          roundedY + height <= area.y + area.height
        ) {
          containingArea = area
          break
        }
      }

      // 确定区域ID和名称
      let areaId = null
      let areaName = '未分配区域'

      if (containingArea) {
        areaId = containingArea.id
        areaName = containingArea.name || `区域${containingArea.id}`
      } else if (this.areaId) {
        // 使用当前选择的区域
        areaId = this.areaId
        const foundArea = this.areasFromApi.find(a => a.id === this.areaId)
        if (foundArea && foundArea.name) {
          areaName = foundArea.name
        }
      }

      const row = Math.floor(this.nextSeatId / 10) + 1 // 按每行10个座位计算排数
      const seatInRow = (this.nextSeatId % 10) || 10 // 行内座位数
      const seatName = `${areaName}${row}排${seatInRow}座`
      const seatNumber = `S${this.nextSeatId}`

      const newSeat = {
        id: this.nextSeatId++,
        x: roundedX,
        y: roundedY,
        width,
        height,
        seatNumber,
        employeeName: '',
        employeeId: '',
        departmentId: '',
        areaId,
        highlighted: false,
        name: seatName,
        floor_id: this.floorId || 1,
        workstation_name: seatName
      }

      this.seats.push(newSeat)

      // 自动进入编辑模式
      this.selectElement(newSeat, 'seat')

      // 如果创建了座位，提示用户这个座位属于哪个区域
      if (containingArea) {
        this.$message.success(`已将座位分配到区域: ${areaName}`)
      } else if (!this.areaId) {
        this.$message.info('未检测到区域，座位未关联区域')
      }
    },

    addArea(x, y, width, height) {
      // 随机生成一个颜色，但使用更柔和的色调
      const getRandomPastelColor = () => {
        // 使用高饱和度、高亮度的颜色
        const h = Math.floor(Math.random() * 360) // 色调
        const s = Math.floor(30 + Math.random() * 40) // 饱和度在30-70%
        const l = Math.floor(75 + Math.random() * 15) // 亮度在75-90%
        return `hsl(${h}, ${s}%, ${l}%)`
      }

      const newArea = {
        id: this.nextAreaId++,
        x: parseFloat(x.toFixed(2)),
        y: parseFloat(y.toFixed(2)),
        width: parseFloat(width.toFixed(2)),
        height: parseFloat(height.toFixed(2)),
        name: `区域${this.nextAreaId - 1}`,
        areaType: 'office',
        capacity: 0,
        description: '',
        color: getRandomPastelColor()
      }

      this.areas.push(newArea)

      // 检查是否有座位在这个区域内，如果有，自动关联
      const seatsInArea = []
      this.seats.forEach(seat => {
        if (
          seat.x >= newArea.x &&
          seat.x + seat.width <= newArea.x + newArea.width &&
          seat.y >= newArea.y &&
          seat.y + seat.height <= newArea.y + newArea.height
        ) {
          seat.areaId = newArea.id
          seat.name = `${newArea.name}${seat.seatNumber}`
          seatsInArea.push(seat)
        }
      })

      // 自动进入编辑模式
      this.selectElement(newArea, 'area')

      // 如果关联了座位，提示用户
      if (seatsInArea.length > 0) {
        this.$message.success(`已将${seatsInArea.length}个座位关联到新区域`)
      }
    },

    // 修改选择元素的方法，确保单击编辑功能正常工作
    selectElement(element, type, event) {
      if (event) {
        event.stopPropagation()
      }

      console.log('选择元素:', element, type)

      // 如果处于删除模式，则删除元素
      if (this.currentMode === 'DELETE') {
        // 删除元素
        if (type === 'seat') {
          this.seats = this.seats.filter(seat => seat.id !== element.id)
          this.$message.success('已删除座位')
        } else {
          // 如果删除区域，先检查是否有座位绑定
          const hasLinkedSeats = this.seats.some(seat => seat.areaId === element.id)
          if (hasLinkedSeats) {
            this.$confirm('该区域有关联的座位，是否继续删除？删除后座位将与该区域解绑', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              // 解除绑定关系
              this.seats.forEach(seat => {
                if (seat.areaId === element.id) {
                  seat.areaId = null
                }
              })

              // 删除区域
              this.areas = this.areas.filter(area => area.id !== element.id)
              this.$message.success('已删除区域，相关座位已解绑')
            }).catch(() => {
              // 取消删除
            })
            return
          }

          this.areas = this.areas.filter(area => area.id !== element.id)
          this.$message.success('已删除区域')
        }
        this.selectedElement = null
        return
      }

      // 切换到选择模式
      if (this.currentMode !== 'SELECT') {
        this.currentMode = 'SELECT'
      }

      // 使用深拷贝创建选定元素的副本
      const elementCopy = JSON.parse(JSON.stringify(element))

      // 确保添加type属性
      elementCopy.type = type

      // 使用Vue的$set确保响应式
      this.$set(this, 'selectedElement', elementCopy)

      // 确保坐标是数值类型
      if (this.selectedElement.x) {
        this.selectedElement.x = parseFloat(this.selectedElement.x)
      }
      if (this.selectedElement.y) {
        this.selectedElement.y = parseFloat(this.selectedElement.y)
      }

      // 检查座位是否有区域关联
      if (type === 'seat' && !element.areaId) {
        this.$message.info('该座位未关联区域，建议选择一个区域')
      }

      console.log('选择后状态:', this.selectedElement)
    },

    // ===== 属性编辑 =====
    applyChanges() {
      if (!this.selectedElement) return

      console.log('applyChanges', this.selectedElement)

      const { type, id } = this.selectedElement
      console.log('applyChanges', type, id)
      console.log('seats', this.seats)
      if (type === 'seat') {
        const index = this.seats.findIndex(seat => seat.id === id)
        console.log('index', index)
        // 确保x和y坐标保留两位小数
        const roundedX = this.formatCoordinates(this.selectedElement.x)
        const roundedY = this.formatCoordinates(this.selectedElement.y)

        // 更新座位属性
        this.seats[index] = {
          ...this.seats[index], // 保留原有属性
          x: roundedX,
          y: roundedY,
          seatNumber: this.selectedElement.seatNumber,
          employeeName: this.selectedElement.employeeName,
          employeeId: this.selectedElement.employeeId,
          departmentId: this.selectedElement.departmentId,
          areaId: this.selectedElement.areaId,
          name: this.selectedElement.seatNumber || this.seats[index].name,
          floor_id: this.floorId || 1
        }
        console.log('seats[index]', this.seats[index])
        // 保存单个座位 - 正确格式化数据为API所需格式
        const seatToSave = {
          floor_id: this.floorId || 1,
          x: roundedX,
          y: roundedY,
          id: this.selectedElement.id,
          staff_name: this.selectedElement.staff_name || undefined,
          staff_job_number: this.selectedElement.staff_job_number || undefined
        }

        console.log('seatToSave', seatToSave)
        this.loading = true
        // 调用API保存单个座位数据 - 注意要传入数组
        seatmarkSaveWorkstations(seatToSave)
          .then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message.success('保存成功')
            } else {
              this.$message.error(response.data.res_message || '保存失败')
            }
          })
          .catch(error => {
            this.loading = false
            this.$message.error('保存失败: ' + error.message)
          })
      } else if (type === 'area') {
        const index = this.areas.findIndex(area => area.id === id)
        if (index !== -1) {
          // 更新区域属性
          this.areas[index] = {
            ...this.areas[index],
            name: this.selectedElement.name,
            areaType: this.selectedElement.areaType,
            capacity: this.selectedElement.capacity,
            description: this.selectedElement.description,
            color: this.selectedElement.color
          }

          this.$message.success('区域信息已更新')
        }
      }

      this.cancelSelection()
    },

    // 测试属性面板显示是否正常
    testPropertyPanel() {
      console.log('属性面板状态:', this.selectedElement ? '显示' : '隐藏')
      console.log('当前模式:', this.currentMode)

      if (this.seats.length > 0) {
        const firstSeat = this.seats[0]
        console.log('尝试选择第一个座位:', firstSeat)
        this.selectElement(firstSeat, 'seat')
        console.log('选择后属性面板状态:', this.selectedElement ? '显示' : '隐藏')
      } else {
        console.log('没有座位可供测试')
      }
    },

    cancelSelection() {
      this.selectedElement = null
    },

    // ===== 座位颜色处理 =====
    getSeatColor(seat) {
      // 从API获取的座位使用特殊颜色标记
      if (seat.isFromAPI) {
        // 如果已分配员工，则使用半透明的部门颜色；否则使用半透明的紫色
        if (seat.employeeName && seat.departmentId) {
          const dept = this.departments.find(d => d.id === seat.departmentId)
          if (dept) {
            return this.adjustColorOpacity(dept.color, 0.5) // 更高的不透明度
          }
        }
        return 'rgba(147, 112, 219, 0.5)' // 半透明紫色，表示API返回的默认座位
      }

      // 标准座位的颜色处理
      // 如果已分配员工，颜色由部门决定
      if (seat.employeeName) {
        if (seat.departmentId) {
          const dept = this.departments.find(d => d.id === seat.departmentId)
          if (dept) {
            // 返回部门颜色但透明度降低
            return this.adjustColorOpacity(dept.color, 0.3)
          }
        }
        return '#91d5ff' // 已分配但无部门的默认颜色
      }

      // 未分配
      return '#ffffff'
    },

    adjustColorOpacity(hexColor, opacity) {
      // 将hex颜色转换为rgba
      const r = parseInt(hexColor.slice(1, 3), 16)
      const g = parseInt(hexColor.slice(3, 5), 16)
      const b = parseInt(hexColor.slice(5, 7), 16)
      return `rgba(${r}, ${g}, ${b}, ${opacity})`
    },

    // ===== 搜索与筛选 =====
    searchSeats() {
      // 重置所有高亮
      this.seats.forEach((seat, index) => {
        this.$set(this.seats[index], 'highlighted', false)
        this.$set(this.seats[index], 'areaHighlighted', false)
      })

      this.areas.forEach((area, index) => {
        this.$set(this.areas[index], 'highlighted', false)
      })

      if (!this.searchQuery) return

      const query = this.searchQuery.toLowerCase()
      const foundSeats = []

      console.log('正在搜索:', query, '座位总数:', this.seats.length)

      // 搜索匹配的座位
      this.seats.forEach((seat, index) => {
        // 检查员工姓名匹配
        const nameMatch = seat.staff_name && seat.staff_name.toLowerCase().includes(query)
        // 检查工号匹配
        const idMatch = seat.employeeId && seat.employeeId.toLowerCase().includes(query)
        // 检查座位号匹配
        const seatNumberMatch = seat.seatNumber && seat.seatNumber.toLowerCase().includes(query)

        if (nameMatch || idMatch) {
          // 工号或姓名匹配，标记为主要高亮
          this.$set(this.seats[index], 'highlighted', true)
          foundSeats.push(seat)
        } else if (seatNumberMatch) {
          // 座位号匹配，标记为次要高亮
          this.$set(this.seats[index], 'highlighted', true)
          foundSeats.push(seat)
        }

        // 检查区域匹配
        if (seat.areaId) {
          const matchedArea = this.areasFromApi.find(area =>
            area.id === seat.areaId && area.name.toLowerCase().includes(query)
          )

          if (matchedArea) {
            // 区域匹配，使用区域高亮样式
            this.$set(this.seats[index], 'areaHighlighted', true)
            foundSeats.push(seat)

            // 同时高亮区域本身
            const visualAreaIndex = this.areas.findIndex(a => a.name && a.name.toLowerCase().includes(query))
            if (visualAreaIndex >= 0) {
              this.$set(this.areas[visualAreaIndex], 'highlighted', true)
            }
          }
        }
      })

      // 如果还没找到匹配的座位，检查区域名称直接匹配
      if (foundSeats.length === 0) {
        this.areas.forEach((area, areaIndex) => {
          if (area.name && area.name.toLowerCase().includes(query)) {
            this.$set(this.areas[areaIndex], 'highlighted', true)

            // 高亮该区域内的所有座位
            this.seats.forEach((seat, seatIndex) => {
              if (seat.areaId && this.areasFromApi.find(a =>
                a.id === seat.areaId && a.name.toLowerCase().includes(query)
              )) {
                this.$set(this.seats[seatIndex], 'areaHighlighted', true)
                foundSeats.push(seat)
              }
            })
          }
        })
      }

      console.log('找到匹配的座位数量:', foundSeats.length)

      // 如果找到匹配的座位，滚动到第一个结果，但不改变缩放比例
      if (foundSeats.length > 0) {
        this.$nextTick(() => {
          this.scrollToElementNoZoom(foundSeats[0])
        })
      }
    },

    // 滚动到元素但不缩放
    scrollToElementNoZoom(element) {
      if (!element || !this.$refs.canvasContainer) return

      console.log('滚动到元素(无缩放):', element)

      // 获取容器
      const container = this.$refs.canvasContainer

      // 计算元素中心位置
      const centerX = element.x + (element.width / 2)
      const centerY = element.y + (element.height / 2)

      // 执行滚动，保持当前缩放比例
      container.scrollTo({
        left: centerX * this.scale - container.clientWidth / 2,
        top: centerY * this.scale - container.clientHeight / 2,
        behavior: 'smooth'
      })

      // 闪烁高亮效果
      const seatIndex = this.seats.findIndex(s => s.id === element.id)
      if (seatIndex >= 0) {
        // 临时移除高亮然后再次添加，触发动画效果重新开始
        this.$set(this.seats[seatIndex], 'highlighted', false)
        setTimeout(() => {
          this.$set(this.seats[seatIndex], 'highlighted', true)
        }, 50)
      }
    },

    filterByDepartment() {
      // 重置所有高亮
      this.seats.forEach((seat, index) => {
        this.$set(this.seats[index], 'highlighted', false)
        this.$set(this.seats[index], 'areaHighlighted', false)
      })

      this.areas.forEach((area, index) => {
        this.$set(this.areas[index], 'highlighted', false)
      })

      if (!this.departmentFilter) return

      const filteredSeats = []

      // 高亮所选部门的所有座位
      this.seats.forEach((seat, index) => {
        if (seat.departmentId === this.departmentFilter) {
          this.$set(this.seats[index], 'highlighted', true)
          filteredSeats.push(seat)
        }
      })

      // 如果找到匹配的座位，滚动到第一个结果，但不改变缩放比例
      if (filteredSeats.length > 0) {
        this.$nextTick(() => {
          this.scrollToElementNoZoom(filteredSeats[0])
        })
      }
    },

    // 处理画布双击
    handleCanvasDoubleClick(event) {
      // 停止事件传播，避免同时触发单击事件
      event.stopPropagation()

      // 使用转换函数获取正确的SVG坐标
      const point = this.clientToSVGPoint(event.clientX, event.clientY)

      // 查找点击位置的元素，优先查找座位
      const clickedElement = this.findElementAtPosition(point.x, point.y)

      if (clickedElement) {
        // 定位到该元素
        this.$nextTick(() => {
          this.scrollAndZoomToElement(clickedElement)
        })
      }
    },

    // 辅助方法，根据坐标查找元素（座位或区域）
    findElementAtPosition(x, y) {
      // 先检查座位
      for (const seat of this.seats) {
        if (
          x >= seat.x &&
          x <= seat.x + seat.width &&
          y >= seat.y &&
          y <= seat.y + seat.height
        ) {
          return { ...seat, type: 'seat' }
        }
      }

      // 再检查区域
      for (const area of this.areas) {
        if (
          x >= area.x &&
          x <= area.x + area.width &&
          y >= area.y &&
          y <= area.y + area.height
        ) {
          return { ...area, type: 'area' }
        }
      }

      return null
    },

    // ===== 数据管理 =====
    generateData() {
      // 显示数据预览弹窗
      this.dataPreviewVisible = true
    },

    exportData() {
      // 导出数据为JSON文件
      const data = {
        seats: this.seats,
        areas: this.areas,
        metadata: {
          imageWidth: this.imageWidth,
          imageHeight: this.imageHeight,
          timestamp: new Date().toISOString()
        }
      }

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = `seatmark-${new Date().getTime()}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      this.dataPreviewVisible = false
    },

    saveData() {
      // 如果已选择楼层，则调用API保存工位数据
      if (this.floorId) {
        this.saveWorkstations()
      } else {
        // 否则提示选择楼层或仅导出数据
        this.$confirm('未选择楼层信息，是否仅导出数据？', '提示', {
          confirmButtonText: '导出数据',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.exportData()
        }).catch(() => {
          // 取消导出
        })
      }
    },

    // 楼层或建筑选择变更
    handleBuildingChange(buildingId) {
      this.buildingId = buildingId
      // this.floorId = null
      this.areaId = null
      if (buildingId) {
        this.fetchFloors(buildingId)
      } else {
        // this.floors = []
      }
    },

    handleFloorChange(floorId) {
      this.floorId = floorId
      this.areaId = null

      // 设置楼层特定的缩放比例
      const floorScale = this.getFloorSpecificScale(floorId)
      console.log(`楼层 ${floorId} 设置缩放比例为: ${floorScale}`)

      if (floorId) {
        this.fetchAreas(floorId)
        // 注意：这里不调用 fetchWorkstations()，让 watch 中的 floorId 监听器通过 loadFloorPlan 来统一处理
        // 避免重复调用导致定位冲突
      } else {
        this.areasFromApi = []
      }
    },

    handleAreaChange(areaId) {
      this.areaId = areaId
      // 选择区域后重新获取工位数据
      if (this.floorId) {
        this.fetchWorkstations()
      }
    },

    // 将坐标值保留两位小数
    formatCoordinates(value) {
      return parseFloat(parseFloat(value).toFixed(2))
    },

    // 座位提示框相关
    showSeatTooltip(seat, event) {
      console.log('显示提示框:', seat)
      // 使用Vue的$set确保响应式更新
      this.$set(this, 'tooltipSeat', JSON.parse(JSON.stringify(seat)))

      // 获取鼠标位置并限制tooltip不超出窗口边界
      const offsetX = 15 // 水平偏移量，避免鼠标遮挡
      const offsetY = 10 // 垂直偏移量

      // 使用$set确保响应式更新
      this.$set(this, 'tooltipPosition', {
        x: Math.min(event.clientX + offsetX, window.innerWidth - 300), // 防止超出右边界
        y: Math.min(event.clientY + offsetY, window.innerHeight - 200) // 防止超出底边界
      })

      // 清除之前的隐藏计时器
      if (this.tooltipTimer) {
        clearTimeout(this.tooltipTimer)
        this.tooltipTimer = null
      }
    },

    hideSeatTooltip() {
      // 使用更长的延迟，避免鼠标短暂离开就消失
      this.tooltipTimer = setTimeout(() => {
        this.$set(this, 'tooltipSeat', null)
      }, 1000) // 增加到1秒
    },

    keepTooltipVisible() {
      // 清除之前的隐藏计时器
      if (this.tooltipTimer) {
        clearTimeout(this.tooltipTimer)
        this.tooltipTimer = null
      }
    },

    getSeatTooltipColor(seat) {
      // 如果有部门，使用部门颜色
      if (seat.departmentId) {
        const dept = this.departments.find(d => d.id === seat.departmentId)
        if (dept) {
          return this.adjustColorOpacity(dept.color, 0.9) // 提高不透明度使文字更清晰
        }
      }

      // 如果没有部门但有员工，使用占用状态颜色
      if (seat.employeeName) {
        return 'rgba(145, 213, 255, 0.9)' // 浅蓝色
      }

      // 未分配状态
      return 'rgba(255, 255, 255, 0.95)'
    },

    getDepartmentName(departmentId) {
      const dept = this.departments.find(d => d.id === departmentId)
      return dept ? dept.name : '未分配'
    },

    getAreaName(areaId) {
      // 检查本地创建的区域
      const area = this.areas.find(a => a.id === areaId)
      if (area) {
        return area.name
      }

      // 检查API返回的区域
      const apiArea = this.areasFromApi.find(a => a.id === areaId)
      if (apiArea) {
        return apiArea.name
      }

      return '未分配区域'
    },

    getSeatTextColor(seat) {
      // 根据座位颜色决定文本颜色
      const bgColor = this.getSeatColor(seat)

      // 判断背景色是否为深色
      if (bgColor.includes('rgba')) {
        // 对于rgba颜色，提取rgb值并计算亮度
        const matches = bgColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i)
        if (matches) {
          const r = parseInt(matches[1])
          const g = parseInt(matches[2])
          const b = parseInt(matches[3])
          // 计算亮度 (按人眼感知权重)
          const brightness = (r * 0.299 + g * 0.587 + b * 0.114)
          // 亮度低于165认为是深色背景，使用白色文字
          return brightness < 165 ? '#ffffff' : '#000000'
        }
      } else if (bgColor.startsWith('#')) {
        // 处理十六进制颜色
        let hex = bgColor.substring(1)
        // 转换短格式 (#fff) 到长格式 (#ffffff)
        if (hex.length === 3) {
          hex = hex.split('').map(c => c + c).join('')
        }
        const r = parseInt(hex.substring(0, 2), 16)
        const g = parseInt(hex.substring(2, 4), 16)
        const b = parseInt(hex.substring(4, 6), 16)
        const brightness = (r * 0.299 + g * 0.587 + b * 0.114)
        return brightness < 165 ? '#ffffff' : '#000000'
      }

      // 默认为黑色文本
      return '#000000'
    },

    // 滚动并缩放到特定元素
    scrollAndZoomToElement(element) {
      if (!element || !this.$refs.canvasContainer) return

      console.log('滚动到元素:', element)

      // 获取容器
      const container = this.$refs.canvasContainer

      // 计算元素中心位置
      const centerX = element.x + (element.width / 2)
      const centerY = element.y + (element.height / 2)

      if (this.useScrollBarsMode) {
        // 滚动条模式
        container.scrollTo({
          left: centerX * this.scale - container.clientWidth / 2,
          top: centerY * this.scale - container.clientHeight / 2,
          behavior: 'smooth'
        })
      } else {
        // Transform模式
        const containerWidth = container.clientWidth
        const containerHeight = container.clientHeight

        // 适当缩放视图
        this.scale = Math.min(1, Math.max(0.5, this.scale))
        this.applyTransform()

        // 计算需要的偏移
        const newOffsetX = containerWidth / 2 - centerX * this.scale
        const newOffsetY = containerHeight / 2 - centerY * this.scale

        // 使用动画滚动到元素
        this.animateTo(newOffsetX, newOffsetY, this.scale)
      }

      // 高亮元素
      if (element.highlighted) {
        const seatIndex = this.seats.findIndex(s => s.id === element.id)
        if (seatIndex >= 0) {
          this.$set(this.seats[seatIndex], 'highlighted', false)
          setTimeout(() => {
            this.$set(this.seats[seatIndex], 'highlighted', true)
          }, 50)
        }
      }
    },

    // 客户端坐标转换为SVG坐标 - 优化并修复Y轴问题
    clientToSVGPoint(clientX, clientY) {
      const svgElement = this.$refs.svgCanvas
      if (!svgElement) return { x: 0, y: 0 }

      // 获取SVG元素的CTM（当前变换矩阵）和它的逆
      const ctm = svgElement.getScreenCTM()
      if (!ctm) return { x: 0, y: 0 }

      const inverseCTM = ctm.inverse()

      // 创建SVG点
      const svgPoint = svgElement.createSVGPoint()

      // 设置客户端坐标
      svgPoint.x = clientX
      svgPoint.y = clientY

      // 使用逆变换将客户端坐标映射到SVG坐标空间
      const transformedPoint = svgPoint.matrixTransform(inverseCTM)

      // 考虑当前变换和Y轴校正
      // 确保yAxisCorrection有效
      const yCorrection = (this.yAxisCorrection && !isNaN(this.yAxisCorrection))
        ? this.yAxisCorrection / this.scale
        : 0

      transformedPoint.x = (transformedPoint.x - this.canvasOffset.x / this.scale)
      transformedPoint.y = (transformedPoint.y - this.canvasOffset.y / this.scale) - yCorrection

      return transformedPoint
    },

    // 处理鼠标滚轮事件
    handleWheel(e) {
      // 缩放处理
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault() // 阻止默认的滚动行为

        // 确定缩放方向
        const delta = e.deltaY || e.detail || e.wheelDelta

        // 缩放比例改变 (delta < 0 表示向上滚动，放大)
        // 使用更平滑的缩放因子
        const scaleFactor = delta < 0 ? 1.03 : 0.97 // 改为更平滑的1.05/0.95

        // 限制缩放范围
        const newScale = Math.max(0.3, Math.min(3.0, this.scale * scaleFactor))

        if (newScale !== this.scale) {
          // 应用新缩放比例
          this.scale = newScale
          this.applyScale()

          // 计算缩放后的位置调整，以确保鼠标指向的内容保持在原位置
          const container = this.$refs.canvasContainer
          if (container) {
            // 调整滚动位置，使鼠标指向的点在缩放后仍然位于相同位置
            container.scrollLeft = e.clientX * newScale / this.scale - e.clientX + container.offsetWidth / 2
            container.scrollTop = e.clientY * newScale / this.scale - e.clientY + container.offsetHeight / 2
          }
        }
      }
    },

    // 计算y轴修正值
    calculateYAxisCorrection() {
      const container = this.$refs.canvasContainer
      if (!container) return

      // 确保图像高度有效
      if (!this.imageHeight || this.imageHeight <= 0) {
        console.warn('图像高度无效，无法计算Y轴校正值', this.imageHeight)
        this.yAxisCorrection = 0
        return
      }

      // 大屏幕下的y轴校正，基于可视区域高度与图像原始高度的比例
      const screenHeight = container.clientHeight
      if (screenHeight > this.imageHeight) {
        // 当屏幕高度大于图像高度时，需要补偿差值
        this.yAxisCorrection = Math.floor((screenHeight - this.imageHeight) / 2)
      } else {
        this.yAxisCorrection = 0
      }

      console.log('Y轴校正值:', this.yAxisCorrection, '屏幕高度:', screenHeight, '图像高度:', this.imageHeight)
    },

    // 计算容器和内容边界
    calculateBounds() {
      const container = this.$refs.canvasContainer
      const svgCanvas = this.$refs.svgCanvas

      if (container && svgCanvas) {
        this.containerBounds = {
          width: container.clientWidth,
          height: container.clientHeight
        }

        this.contentBounds = {
          width: this.imageWidth || svgCanvas.clientWidth,
          height: this.imageHeight || svgCanvas.clientHeight
        }

        console.log('容器边界:', this.containerBounds, '内容边界:', this.contentBounds)
      }
    },

    // 初始化滚动条模式
    initScrollBarsMode() {
      const container = this.$refs.canvasContainer
      if (!container) return

      // 计算适合容器的初始滚动位置
      if (this.imageWidth && this.imageHeight) {
        // 重置transform
        this.canvasOffset = { x: 0, y: 0 }

        // 滚动到图像中心位置
        setTimeout(() => {
          const scrollLeft = Math.max(0, (this.imageWidth - container.clientWidth) / 2)
          const scrollTop = Math.max(0, (this.imageHeight - container.clientHeight) / 2)

          container.scrollLeft = scrollLeft
          container.scrollTop = scrollTop

          console.log('初始化滚动位置完成')
        }, 50)
      }
    },

    // 只应用楼层特定的缩放比例，不改变位置
    applyFloorScale() {
      const floorScale = this.getFloorSpecificScale(this.floorId)
      console.log(`应用楼层缩放 - 楼层 ${this.floorId} 设置比例为: ${floorScale}`)

      // 只设置缩放，不改变滚动位置
      this.scale = floorScale
      this.applyScale()
    },

    // 统一应用楼层定位：缩放比例 + 精确定位
    applyFloorPositioning() {
      if (!this.backgroundImage || !this.imageWidth || !this.imageHeight) {
        console.log('图片未加载完成，跳过定位')
        return
      }

      const container = this.$refs.canvasContainer
      if (!container) {
        console.log('容器未找到，跳过定位')
        return
      }

      // 防止重复调用 - 添加防抖机制
      if (this.positioningInProgress) {
        console.log('定位进行中，跳过重复调用')
        return
      }
      this.positioningInProgress = true

      // 记录当前缩放比例
      const currentScale = this.scale

      // 设置楼层特定的缩放比例
      const floorScale = this.getFloorSpecificScale(this.floorId)
      console.log(`应用楼层定位 - 楼层 ${this.floorId} 设置缩放比例: ${currentScale} → ${floorScale}`)

      // 计算缩放变化幅度
      const scaleChangeRatio = Math.abs(floorScale - currentScale) / currentScale

      // 根据缩放变化幅度动态计算延迟时间
      let delayTime = 100 // 基础延迟
      if (scaleChangeRatio > 0.5) {
        // 如果缩放变化超过50%，增加延迟
        delayTime = 200
        console.log(`缩放变化较大 (${(scaleChangeRatio * 100).toFixed(1)}%)，增加延迟到 ${delayTime}ms`)
      }

      this.scale = floorScale
      this.applyScale()

      // 强制定位函数 - 统一使用精确偏移定位
      const forcePositioning = () => {
        // 所有楼层都使用精确定位，基于实测数据
        const floorOffset = this.getFloorSpecificOffset(this.floorId)
        const targetLeft = floorOffset.x * this.scale
        const targetTop = floorOffset.y * this.scale
        console.log(`楼层 ${this.floorId} 精确定位到: (${targetLeft}, ${targetTop}) [原始坐标: (${floorOffset.x}, ${floorOffset.y})]`)

        // 使用多种方法强制定位
        container.scrollLeft = targetLeft
        container.scrollTop = targetTop

        container.scrollTo({
          left: targetLeft,
          top: targetTop,
          behavior: 'auto'
        })

        // 验证定位是否成功
        setTimeout(() => {
          const actualLeft = container.scrollLeft
          const actualTop = container.scrollTop
          console.log(`📍 定位验证 - 楼层 ${this.floorId}: 目标(${targetLeft},${targetTop}) 实际(${actualLeft},${actualTop})`)

          const tolerance = 5 // 允许5px的误差
          if (Math.abs(actualLeft - targetLeft) > tolerance || Math.abs(actualTop - targetTop) > tolerance) {
            console.log('⚠️ 定位未成功，重新强制定位')
            container.scrollLeft = targetLeft
            container.scrollTop = targetTop
          } else {
            console.log('✅ 定位成功')
          }
          this.positioningInProgress = false
        }, 50)
      }

      if (scaleChangeRatio > 0.5) {
        // 对于大幅度缩放变化，使用双重延迟确保渲染完成
        setTimeout(() => {
          requestAnimationFrame(() => {
            setTimeout(forcePositioning, 150)
          })
        }, delayTime)
      } else {
        // 小幅度变化，使用常规延迟
        setTimeout(forcePositioning, delayTime + 100)
      }
    },

    // 强制重置缩放
    forceResetZoom() {
      // 设置楼层特定的缩放比例而不是固定为1
      const floorScale = this.getFloorSpecificScale(this.floorId)
      console.log(`重置缩放 - 楼层 ${this.floorId} 设置比例为: ${floorScale}`)

      this.scale = floorScale
      this.applyScale()

      // 重置后滚动到楼层特定的位置
      const container = this.$refs.canvasContainer
      if (container && this.imageWidth && this.imageHeight) {
        // 获取当前楼层的位置偏移
        const floorOffset = this.getFloorSpecificOffset(Number(this.floorId))

        // 使用setTimeout确保CSS缩放渲染完成后再滚动
        setTimeout(() => {
          const targetLeft = floorOffset.x * this.scale
          const targetTop = floorOffset.y * this.scale
          console.log(`forceResetZoom - 楼层 ${this.floorId} 重置到缩放后位置: (${targetLeft}, ${targetTop})`)
          container.scrollTo({
            left: targetLeft,
            top: targetTop,
            behavior: 'auto'
          })
        }, 100)
      } else {
        console.log('重置缩放: 容器或图像尺寸不可用', container, this.imageWidth, this.imageHeight)
      }
    },

    // 分析工位分布，找到合适的分割点
    findSplitPoint() {
      if (this.seats.length === 0) {
        return null
      }

      // 按工位名称排序，找到G1列的位置
      const sortedSeats = [...this.seats].sort((a, b) => {
        // 提取工位名称中的字母和数字部分
        const extractParts = (name) => {
          const match = name.match(/([A-Z]+)(\d+)/)
          return match ? { letter: match[1], number: parseInt(match[2]) } : { letter: name, number: 0 }
        }

        const partsA = extractParts(a.workstation_name)
        const partsB = extractParts(b.workstation_name)

        // 先按字母排序，再按数字排序
        if (partsA.letter !== partsB.letter) {
          return partsA.letter.localeCompare(partsB.letter)
        }
        return partsA.number - partsB.number
      })

      // 找到G1工位的Y坐标
      const g1Seat = sortedSeats.find(seat => seat.workstation_name.startsWith('G1'))
      if (g1Seat) {
        console.log('找到G1工位，Y坐标:', g1Seat.y)
        return g1Seat.y
      }

      // 如果没有G1，尝试找到G开头的第一个工位
      const gSeat = sortedSeats.find(seat => seat.workstation_name.startsWith('G'))
      if (gSeat) {
        console.log('找到G系列工位，Y坐标:', gSeat.y)
        return gSeat.y
      }

      // 如果都没有，按工位Y坐标的中位数分割
      const yCoords = this.seats.map(seat => seat.y).sort((a, b) => a - b)
      const medianY = yCoords[Math.floor(yCoords.length / 2)]
      console.log('使用Y坐标中位数分割:', medianY)
      return medianY
    },

    // 分析图像尺寸和比例
    analyzeImageDimensions() {
      if (!this.imageWidth || !this.imageHeight) {
        console.log('图像尺寸未加载')
        return
      }

      const aspectRatio = this.imageWidth / this.imageHeight
      const a4LandscapeRatio = 297 / 210 // A4横向比例约1.41
      const splitPoint = this.findSplitPoint()

      console.log('=== 图像尺寸分析 ===')
      console.log(`图像宽度: ${this.imageWidth}px`)
      console.log(`图像高度: ${this.imageHeight}px`)
      console.log(`图像长宽比: ${aspectRatio.toFixed(2)}`)
      console.log(`A4横向比例: ${a4LandscapeRatio.toFixed(2)}`)
      console.log(`分割点Y坐标: ${splitPoint}`)

      if (aspectRatio > a4LandscapeRatio * 2) {
        console.log('建议: 图像太宽，适合横向分割为左右两部分')
        return 'horizontal'
      } else if (aspectRatio < a4LandscapeRatio) {
        console.log('建议: 图像较高，适合纵向分割为上下两部分')
        return 'vertical'
      } else {
        console.log('建议: 图像比例适中，可以考虑缩放到单页')
        return 'single'
      }
    },

    // 打印工位图
    handlePrint() {
      // 分析图像尺寸
      // const suggestion = this.analyzeImageDimensions()

      // 获取打印内容
      const printContent = document.getElementById('printTemplate').innerHTML

      // 创建打印窗口
      const printWindow = window.open('', '_blank', 'width=800,height=600')

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>工位图打印 - ${this.getFloorName(this.floorId)}</title>
          <style>
            @page {
              size: A4 landscape;
              /* 关键改动：移除页边距实现无边距打印 */
              margin: 0;
            }
            
            body {
              margin: 0;
              font-family: 'Microsoft YaHei', Arial, sans-serif;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            
            .print-page {
              width: 297mm; /* A4横向全宽 */
              height: 210mm; /* A4横向全高 */
              page-break-after: always;
              overflow: hidden;
              margin: 0;
              padding: 0;
            }
            
            .print-page:last-child {
              page-break-after: auto;
            }
            
            .print-page-break {
              page-break-before: always;
            }
            
            .print-svg-page {
              width: 100%;
              height: 100%;
              display: block;
              margin: 0;
              padding: 0;
            }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
        </html>
      `)

      printWindow.document.close()

      // 等待内容加载完成后再打印
      printWindow.onload = function() {
        setTimeout(() => {
          printWindow.focus()
          printWindow.print()
          // 延迟关闭窗口，给用户时间选择打印机
          setTimeout(() => {
            printWindow.close()
          }, 1000)
        }, 1000)
      }
    },

    getFloorName(floorId) {
      const floor = this.floors.find(f => f.strValue === floorId)
      return floor ? floor.strKey : '未知楼层'
    },

    getCurrentTime() {
      return new Date().toLocaleString()
    },

    getLastTwoChars(str) {
      if (!str) return ''
      // 去除空格并获取最后两个字符
      const trimmed = str.trim()
      return trimmed.length > 2 ? trimmed.slice(-2) : trimmed
    },

    getPrintSeatColor(seat) {
      // 为打印优化的座位颜色 - 使用浅色便于在纸上打印
      if (seat.staff_name || seat.employeeName) {
        // 已分配座位 - 根据部门设置不同的浅色
        if (seat.departmentId) {
          const dept = this.departments.find(d => d.id === seat.departmentId)
          if (dept) {
            // 将部门颜色转换为更适合打印的浅色
            return this.convertToPrintColor(dept.color)
          }
        }
        return '#E6F7FF' // 已分配但无部门的浅蓝色
      } else {
        return '#FFFFFF' // 未分配的白色
      }
    },

    // 将颜色转换为适合打印的浅色
    convertToPrintColor(hexColor) {
      // 简单的颜色转换逻辑，将颜色变得更淡以适应打印
      const colorMap = {
        '#f56c6c': '#FFEBEE', // 红色 -> 浅红
        '#409eff': '#E3F2FD', // 蓝色 -> 浅蓝
        '#67c23a': '#F1F8E9', // 绿色 -> 浅绿
        '#e6a23c': '#FFF8E1', // 橙色 -> 浅橙
        '#9966ff': '#F3E5F5', // 紫色 -> 浅紫
        '#19be6b': '#E8F5E8', // 青绿 -> 浅青绿
        '#ff9900': '#FFF3E0', // 橙黄 -> 浅橙黄
        '#ff5252': '#FFEBEE', // 红色 -> 浅红
        '#00bcd4': '#E0F2F1', // 青色 -> 浅青
        '#795548': '#EFEBE9' // 棕色 -> 浅棕
      }
      return colorMap[hexColor] || '#F5F5F5' // 默认浅灰色
    },

    /**
     * @description: 测试直接定位功能
     */
    testDirectPositioning() {
      const container = this.$refs.canvasContainer
      if (!container) {
        console.log('❌ 容器未找到')
        this.$message.error('容器未找到')
        return
      }

      console.log('🧪 开始测试直接定位到(0,0)')
      console.log(`📊 定位前状态: scrollLeft=${container.scrollLeft}, scrollTop=${container.scrollTop}`)

      // 方法1：直接设置属性
      console.log('方法1: 直接设置scrollLeft/scrollTop')
      container.scrollLeft = 0
      container.scrollTop = 0

      setTimeout(() => {
        console.log(`📊 方法1后状态: scrollLeft=${container.scrollLeft}, scrollTop=${container.scrollTop}`)

        // 方法2：使用scrollTo
        console.log('方法2: 使用scrollTo')
        container.scrollTo({
          left: 0,
          top: 0,
          behavior: 'auto'
        })

        setTimeout(() => {
          console.log(`📊 方法2后状态: scrollLeft=${container.scrollLeft}, scrollTop=${container.scrollTop}`)

          // 最终验证
          const finalLeft = container.scrollLeft
          const finalTop = container.scrollTop

          if (finalLeft === 0 && finalTop === 0) {
            console.log('✅ 定位成功！')
            this.$message.success('定位测试成功 - 已定位到(0,0)')
          } else {
            console.log(`❌ 定位失败！实际位置: (${finalLeft}, ${finalTop})`)
            this.$message.error(`定位测试失败 - 实际位置: (${finalLeft}, ${finalTop})`)

            // 尝试强制定位
            console.log('🔧 尝试强制定位...')
            container.scrollLeft = 0
            container.scrollTop = 0

            setTimeout(() => {
              const retryLeft = container.scrollLeft
              const retryTop = container.scrollTop
              console.log(`📊 强制定位后状态: scrollLeft=${retryLeft}, scrollTop=${retryTop}`)
            }, 100)
          }
        }, 100)
      }, 50)
    },

    /**
      * @description: 显示原点(0,0)标记
      */
    showOriginMarker() {
      this.showOrigin = !this.showOrigin
      this.showGrid = this.showOrigin

      if (this.showOrigin) {
        console.log('🎯 显示原点标记，红色十字标记SVG坐标系的(0,0)位置')
        this.$message.success('已显示原点标记 - 红色十字标记真正的(0,0)位置')

        // 自动定位到原点附近
        const container = this.$refs.canvasContainer
        if (container) {
          setTimeout(() => {
            container.scrollTo({
              left: 0,
              top: 0,
              behavior: 'smooth'
            })
          }, 100)
        }
      } else {
        console.log('🎯 隐藏原点标记')
        this.$message.info('已隐藏原点标记')
      }
    },

    /**
      * @description: 分析画布边界和滚动范围
      */
    analyzeCanvasBounds() {
      const container = this.$refs.canvasContainer
      const svgCanvas = this.$refs.svgCanvas

      if (!container || !svgCanvas) {
        this.$message.error('容器或画布未找到')
        return
      }

      console.log('📐 画布边界分析开始...')

      // 容器信息
      const containerInfo = {
        宽度: container.clientWidth,
        高度: container.clientHeight,
        当前滚动位置: {
          left: container.scrollLeft,
          top: container.scrollTop
        },
        最大可滚动范围: {
          maxLeft: container.scrollWidth - container.clientWidth,
          maxTop: container.scrollHeight - container.clientHeight
        },
        总内容尺寸: {
          width: container.scrollWidth,
          height: container.scrollHeight
        }
      }

      // SVG信息
      const viewBox = svgCanvas.getAttribute('viewBox')
      const svgInfo = {
        SVG宽度: svgCanvas.getAttribute('width'),
        SVG高度: svgCanvas.getAttribute('height'),
        ViewBox: viewBox,
        当前变换: svgCanvas.style.transform || '无',
        缩放比例: this.scale
      }

      // 图片信息
      const imageInfo = {
        图片宽度: this.imageWidth,
        图片高度: this.imageHeight,
        缩放后宽度: this.imageWidth * this.scale,
        缩放后高度: this.imageHeight * this.scale
      }

      console.log('📊 容器信息:', containerInfo)
      console.log('📊 SVG信息:', svgInfo)
      console.log('📊 图片信息:', imageInfo)

      // 计算真正的(0,0)位置相对于可视区域的偏移
      const trueOriginOffset = {
        相对容器左上角的X偏移: -container.scrollLeft,
        相对容器左上角的Y偏移: -container.scrollTop,
        说明: '负值表示原点在可视区域左上方'
      }

      console.log('🎯 真实原点位置:', trueOriginOffset)

      // 生成详细报告
      const report = `
📐 画布边界分析报告

🖼️ 容器信息：
• 可视区域：${containerInfo.宽度} × ${containerInfo.高度}
• 当前滚动：(${containerInfo.当前滚动位置.left}, ${containerInfo.当前滚动位置.top})
• 内容总尺寸：${containerInfo.总内容尺寸.width} × ${containerInfo.总内容尺寸.height}
• 可滚动范围：X轴 0~${containerInfo.最大可滚动范围.maxLeft}，Y轴 0~${containerInfo.最大可滚动范围.maxTop}

🎨 SVG画布：
• 画布尺寸：${svgInfo.SVG宽度} × ${svgInfo.SVG高度}
• ViewBox：${svgInfo.ViewBox}
• 当前缩放：${svgInfo.缩放比例}

🖼️ 背景图片：
• 原始尺寸：${imageInfo.图片宽度} × ${imageInfo.图片高度}
• 缩放后尺寸：${Math.round(imageInfo.缩放后宽度)} × ${Math.round(imageInfo.缩放后高度)}

🎯 坐标系说明：
• SVG原点(0,0)相对当前可视区域的位置：(${trueOriginOffset.相对容器左上角的X偏移}, ${trueOriginOffset.相对容器左上角的Y偏移})
• 当scrollLeft=0, scrollTop=0时，SVG原点就在可视区域左上角
• 点击"显示原点"可看到红色十字标记的真实(0,0)位置
       `

      console.log(report)

      this.$alert(report, '画布边界分析', {
        confirmButtonText: '我知道了',
        customClass: 'canvas-analysis-dialog'
      })

      // 测试滚动到各个关键位置
      this.testKeyPositions(containerInfo)
    },

    /**
      * @description: 测试关键位置
      */
    testKeyPositions(containerInfo) {
      const container = this.$refs.canvasContainer
      if (!container) return

      console.log('🧪 开始测试关键位置...')

      const positions = [
        { name: '左上角(0,0)', left: 0, top: 0 },
        { name: '右上角', left: containerInfo.最大可滚动范围.maxLeft, top: 0 },
        { name: '左下角', left: 0, top: containerInfo.最大可滚动范围.maxTop },
        { name: '右下角', left: containerInfo.最大可滚动范围.maxLeft, top: containerInfo.最大可滚动范围.maxTop },
        { name: '中心点', left: containerInfo.最大可滚动范围.maxLeft / 2, top: containerInfo.最大可滚动范围.maxTop / 2 }
      ]

      let currentIndex = 0

      const testNext = () => {
        if (currentIndex >= positions.length) {
          console.log('✅ 关键位置测试完成')
          return
        }

        const pos = positions[currentIndex]
        console.log(`🎯 测试位置 ${currentIndex + 1}/${positions.length}: ${pos.name} (${pos.left}, ${pos.top})`)

        container.scrollTo({
          left: pos.left,
          top: pos.top,
          behavior: 'smooth'
        })

        setTimeout(() => {
          const actual = { left: container.scrollLeft, top: container.scrollTop }
          console.log(`实际到达位置: (${actual.left}, ${actual.top})`)
          currentIndex++
          setTimeout(testNext, 1000) // 1秒后测试下一个位置
        }, 500)
      }

      // 询问是否开始测试
      this.$confirm('是否自动测试各个关键位置？这将自动滚动到不同位置帮您了解坐标系', '自动测试', {
        confirmButtonText: '开始测试',
        cancelButtonText: '不用了',
        type: 'info'
      }).then(() => {
        testNext()
      }).catch(() => {
        console.log('用户取消了关键位置测试')
      })
    },

    /**
       * @description: 精确定位到SVG原点(0,0)
       */
    locateToSVGOrigin() {
      const container = this.$refs.canvasContainer
      const svgCanvas = this.$refs.svgCanvas

      if (!container || !svgCanvas) {
        this.$message.error('容器或SVG画布未找到')
        return
      }

      console.log('🎯 开始精确定位到SVG原点(0,0)...')

      // 获取SVG相关信息
      const containerRect = container.getBoundingClientRect()
      const svgRect = svgCanvas.getBoundingClientRect()

      // 获取当前变换信息
      const currentTransform = svgCanvas.style.transform || ''
      const viewBox = svgCanvas.getAttribute('viewBox') || '0 0 100 100'
      const [vbX, vbY, vbWidth, vbHeight] = viewBox.split(' ').map(Number)

      console.log('📊 SVG分析信息:')
      console.log('- 容器位置:', { left: containerRect.left, top: containerRect.top, width: containerRect.width, height: containerRect.height })
      console.log('- SVG位置:', { left: svgRect.left, top: svgRect.top, width: svgRect.width, height: svgRect.height })
      console.log('- ViewBox:', { x: vbX, y: vbY, width: vbWidth, height: vbHeight })
      console.log('- 当前变换:', currentTransform)
      console.log('- 当前缩放:', this.scale)

      // 方法1：通过ViewBox计算SVG原点在容器中的位置
      let svgOriginX = 0
      let svgOriginY = 0

      // 如果有ViewBox偏移，需要考虑
      if (vbX !== 0 || vbY !== 0) {
        svgOriginX = -vbX * this.scale
        svgOriginY = -vbY * this.scale
        console.log('🔧 ViewBox偏移调整:', { x: svgOriginX, y: svgOriginY })
      }

      // 方法2：通过SVG元素的getBBox计算（如果有内容的话）
      try {
        const bbox = svgCanvas.getBBox()
        console.log('📐 SVG BBox:', bbox)

        // 如果图片有偏移，也需要考虑
        if (this.imageWidth && this.imageHeight) {
          // 图片通常从(0,0)开始，但可能被缩放
          console.log('🖼️ 图片信息:', {
            原始尺寸: `${this.imageWidth}x${this.imageHeight}`,
            缩放后尺寸: `${this.imageWidth * this.scale}x${this.imageHeight * this.scale}`
          })
        }
      } catch (e) {
        console.log('⚠️ 无法获取SVG BBox:', e.message)
      }

      // 计算需要滚动到的位置
      const targetScrollLeft = svgOriginX
      const targetScrollTop = svgOriginY

      console.log(`🎯 计算出的SVG原点位置: (${targetScrollLeft}, ${targetScrollTop})`)
      console.log(`📍 当前滚动位置: (${container.scrollLeft}, ${container.scrollTop})`)

      // 执行定位
      container.scrollTo({
        left: targetScrollLeft,
        top: targetScrollTop,
        behavior: 'smooth'
      })

      // 验证定位结果
      setTimeout(() => {
        const actualLeft = container.scrollLeft
        const actualTop = container.scrollTop
        console.log(`📍 定位后滚动位置: (${actualLeft}, ${actualTop})`)

        const deltaX = Math.abs(actualLeft - targetScrollLeft)
        const deltaY = Math.abs(actualTop - targetScrollTop)

        if (deltaX < 5 && deltaY < 5) {
          console.log('✅ SVG原点定位成功！')
          this.$message.success(`已定位到SVG原点 - 位置偏差: (${deltaX.toFixed(1)}, ${deltaY.toFixed(1)})`)

          // 自动显示原点标记以验证
          if (!this.showOrigin) {
            this.showOrigin = true
            this.$message.info('已自动显示原点标记，红色十字应该在左上角附近')
          }
        } else {
          console.log(`⚠️ 定位可能不准确，偏差: (${deltaX.toFixed(1)}, ${deltaY.toFixed(1)})`)
          this.$message.warning(`定位完成，但可能有偏差: (${deltaX.toFixed(1)}, ${deltaY.toFixed(1)})`)
        }
      }, 300)
    },

    /**
        * @description: 记录当前位置为楼层默认位置
        */
    recordCurrentAsFloorPosition() {
      const container = this.$refs.canvasContainer
      if (!container) {
        this.$message.error('容器未找到')
        return
      }

      // 获取当前位置信息
      const currentLeft = container.scrollLeft
      const currentTop = container.scrollTop
      const currentScale = this.scale
      const floorSpecificScale = this.getFloorSpecificScale(this.floorId)

      // 计算原始坐标（基于楼层特定缩放）
      const originalX = Math.round(currentLeft / floorSpecificScale)
      const originalY = Math.round(currentTop / floorSpecificScale)

      // 也计算基于当前缩放的坐标
      const currentScaleX = Math.round(currentLeft / currentScale)
      const currentScaleY = Math.round(currentTop / currentScale)

      console.log('📍 当前位置记录:')
      console.log(`- 楼层: ${this.floorId}`)
      console.log(`- 滚动位置: (${currentLeft}, ${currentTop})`)
      console.log(`- 当前缩放: ${currentScale}`)
      console.log(`- 楼层特定缩放: ${floorSpecificScale}`)
      console.log(`- 推荐原始坐标: (${originalX}, ${originalY})`)
      console.log(`- 当前缩放下的原始坐标: (${currentScaleX}, ${currentScaleY})`)

      // 生成代码片段
      const codeSnippet = `case ${this.floorId}:
  return { x: ${originalX}, y: ${originalY} } // 楼层${this.floorId} - 记录于 ${new Date().toLocaleString()}`

      // 显示确认对话框
      const message = `
📍 当前位置信息：

🏢 楼层：${this.floorId}
📍 滚动位置：(${currentLeft}, ${currentTop})
📏 当前缩放：${currentScale}
📏 楼层标准缩放：${floorSpecificScale}

🎯 建议的原始坐标：(${originalX}, ${originalY})

⚠️ 这个位置看起来合适吗？如果合适，将会生成代码片段供您复制。

👀 提示：
• 如果工位显示区域居中且完整可见 → 位置合适 ✅
• 如果工位被裁切或位置偏离 → 需要调整位置 ❌
         `

      this.$confirm(message, `记录楼层${this.floorId}的位置`, {
        confirmButtonText: '位置合适，生成代码',
        cancelButtonText: '位置不好，我再调整',
        type: 'info',
        dangerouslyUseHTMLString: false,
        customClass: 'position-record-dialog'
      }).then(() => {
        // 用户确认位置合适，显示代码片段
        this.showCodeSnippet(this.floorId, originalX, originalY, codeSnippet)
      }).catch(() => {
        this.$message.info('已取消记录，您可以拖动或缩放到合适位置后再次点击记录')
      })
    },

    /**
        * @description: 显示代码片段
        */
    showCodeSnippet(floorId, x, y, codeSnippet) {
      const message = `
🎉 位置记录成功！

📍 楼层 ${floorId} 的推荐坐标：(${x}, ${y})

📋 请复制以下代码到 getFloorSpecificOffset 方法中：

${codeSnippet}

🔧 操作步骤：
1. 复制上面的代码
2. 在 getFloorSpecificOffset 方法中找到 case ${floorId}
3. 替换 return 语句
4. 保存文件

💡 下次切换到楼层${floorId}时，就会自动定位到这个位置！
         `

      this.$alert(message, '代码生成完成', {
        confirmButtonText: '我知道了',
        customClass: 'code-snippet-dialog'
      })

      // 同时在控制台输出便于复制
      console.log('%c📋 复制以下代码:', 'color: #007aff; font-weight: bold; font-size: 14px;')
      console.log(codeSnippet)
    },

    /**
        * @description: 切换调试模式（紧急情况下使用）
        * 在控制台中运行: this.$refs.seatmark.toggleDebugMode()
        */
    toggleDebugMode() {
      this.isDevelopmentMode = !this.isDevelopmentMode
      const modeText = this.isDevelopmentMode ? '开发/调试模式' : '生产模式'
      console.log(`🔄 已切换到${modeText}`)
      this.$message.info(`已切换到${modeText}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.seatmark-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  background-color: #f5f7fa;
  position: relative;
  overflow: hidden;

  .toolbar {
    backdrop-filter: blur(10px);
    background-color: rgba(255, 255, 255, 0.85);
    padding: 10px;
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-wrap: wrap;
    align-items: center;

    .tool-group {
      margin-right: 16px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;

      &:last-child {
        margin-right: 0;
        margin-left: auto;
      }
    }

    /deep/ .el-button {
      border-radius: 8px;
      margin-right: 10px;
      transition: all 0.2s ease;

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
    }

    /deep/ .el-select, /deep/ .el-input {
      .el-input__inner {
        border-radius: 8px;
      }
    }
  }

  .main-content {
    display: flex;
    flex: 1;
    height: 100%;
    width: 100%;
    position: relative;

    .canvas-container {
      flex: 1;
      position: relative;
      overflow: auto !important; /* 允许滚动但隐藏滚动条 */
        height: 100%;
          width: 100%;
      background-color: #f0f0f0;
      touch-action: pan-x pan-y; /* 允许默认的平移行为 */
      -webkit-overflow-scrolling: touch; /* 支持iOS的默认滚动行为 */
      user-select: none; /* 防止文本选择干扰拖拽 */

      /* 隐藏滚动条但保留功能 - 各浏览器兼容 */
      &::-webkit-scrollbar {
        width: 0px;  /* Chrome, Safari, Opera */
        height: 0px;
      }

      scrollbar-width: none;  /* Firefox */
      -ms-overflow-style: none;  /* IE and Edge */

      /* 拖拽模式样式 */
      &.drag-mode {
        cursor: grab;

        &:active {
          cursor: grabbing;
        }
      }

      .svg-canvas {
        position: relative;
        overflow: visible;
        height: 100%;
        width: 100%;
        will-change: transform; /* 告诉浏览器元素会有变换，提高性能 */
        // padding: 10px; /* 增加内边距，确保在缩小时周围有空间 */

        svg {
          background-color: #ffffff;
          box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
          will-change: transform;
          transform-origin: 0 0;
          min-width: 100%;
          min-height: 100%;
          transform: translate(0px, 0px) scale(1); /* 初始变换 */
          transition: transform 40ms cubic-bezier(0.23, 1, 0.32, 1); /* 更快的过渡 */

          /* 拖拽时禁用过渡效果，确保实时响应 */
          &.dragging {
            transition: none !important;
          }

          &.drag-cursor {
            cursor: grab;

            &.dragging {
              cursor: grabbing;
            }
          }

          .seat {
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);
            border-radius: 6px;
            will-change: transform; /* 提高悬浮效果性能 */

            &.selected {
              stroke: #007aff;
              stroke-width: 2px;
              filter: drop-shadow(0 0 8px rgba(0, 122, 255, 0.3));
            }

            &.highlighted {
              stroke: #ff3b30;
              stroke-width: 3px;
              filter: drop-shadow(0 0 8px rgba(255, 59, 48, 0.4));
              animation: pulse 1.5s infinite;
            }

            &.area-highlighted {
              stroke: #5ac8fa;
              stroke-width: 2px;
              filter: drop-shadow(0 0 6px rgba(90, 200, 250, 0.3));
            }
          }

          .area {
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);

            &.selected {
              stroke: #007aff;
              stroke-width: 2px;
            }

            &.highlighted {
              stroke: #5ac8fa;
              stroke-width: 2px;
              animation: areaPulse 1.5s infinite;
            }
          }
        }

        .canvas-controls {
          position: absolute;
          top: 30px;
          right: 10px;
          z-index: 10;
          backdrop-filter: blur(8px);
          background-color: rgba(255, 255, 255, 0.8);
          padding: 6px;
          border-radius: 12px;
          box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.08);

          /deep/ .el-button {
            border-radius: 8px;
            transition: all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);

            &:hover {
              transform: translateY(-1px);
            }
          }
        }
      }
    }

    .property-panel {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 320px;
      background-color: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-left: 1px solid rgba(220, 223, 230, 0.5);
      display: flex;
      flex-direction: column;
      z-index: 90;
      transform: translateX(100%);
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.05);

      &.visible {
        transform: translateX(0);
      }

      .panel-header {
        padding: 16px;
        border-bottom: 1px solid rgba(220, 223, 230, 0.5);
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
          margin: 0;
          font-size: 18px;
          color: #303133;
          font-weight: 500;
        }
      }

      .panel-content {
        padding: 16px;
        flex: 1;
        overflow-y: auto;

        /deep/ .el-form-item {
          margin-bottom: 18px;

          .el-form-item__label {
            font-weight: 500;
          }

          .el-input__inner, .el-textarea__inner {
            border-radius: 8px;
          }
        }
      }

      .panel-footer {
        padding: 12px 16px;
        border-top: 1px solid rgba(220, 223, 230, 0.5);
        display: flex;
        justify-content: flex-end;

        .el-button {
          border-radius: 8px;
          padding: 10px 20px;

          &:hover {
            transform: translateY(-1px);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          }
        }
      }
    }
  }

  .legend-container {
    position: absolute;
    bottom: 20px;
    left: 20px;
    backdrop-filter: blur(10px);
    background-color: rgba(255, 255, 255, 0.85);
    padding: 12px;
    border-radius: 12px;
    z-index: 90;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    max-width: 300px;
    max-height: 80vh;
    overflow-y: auto;
    transform: translateY(calc(100% - 50px));
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
      transform: translateY(0);
    }

    &::before {
      content: '图例';
      display: block;
      font-weight: 500;
      text-align: center;
      margin-bottom: 8px;
      color: #606266;
    }

    .legend-section {
      margin-bottom: 16px;

      &:last-child {
        margin-bottom: 0;
      }

      h4 {
        margin: 0 0 10px 0;
        font-size: 14px;
        color: #303133;
        font-weight: 500;
      }

      .legend-items {
        display: flex;
        flex-wrap: wrap;

        .legend-item {
          display: flex;
          align-items: center;
          margin-right: 12px;
          margin-bottom: 8px;

          .color-box {
            width: 16px;
            height: 16px;
            border-radius: 4px;
            border: 1px solid rgba(220, 223, 230, 0.5);
            margin-right: 6px;
          }

          .area-type-box {
            &.office {
              background-color: #e1f3d8;
            }

            &.meeting {
              background-color: #fef0f0;
            }

            &.relax {
              background-color: #ecf5ff;
            }

            &.pantry {
              background-color: #fdf6ec;
            }

            &.reception {
              background-color: #f0f9eb;
            }
          }

          .legend-label {
            font-size: 12px;
            color: #606266;
          }
        }
      }
    }
  }
}

.data-preview {
  max-height: 500px;
  overflow: auto;

  pre {
    background-color: #f5f7fa;
    padding: 15px;
    border-radius: 8px;
    margin: 0;
    font-family: monospace;
    white-space: pre-wrap;
    word-break: break-word;
  }
}

@keyframes pulse {
  0% {
    stroke-opacity: 1;
    stroke-width: 3px;
    filter: drop-shadow(0 0 6px rgba(255, 59, 48, 0.6));
  }
  50% {
    stroke-opacity: 0.7;
    stroke-width: 5px;
    filter: drop-shadow(0 0 12px rgba(255, 59, 48, 0.8));
  }
  100% {
    stroke-opacity: 1;
    stroke-width: 3px;
    filter: drop-shadow(0 0 6px rgba(255, 59, 48, 0.6));
  }
}

@keyframes areaPulse {
  0% {
    stroke-opacity: 1;
    stroke-width: 3px;
    filter: drop-shadow(0 0 6px rgba(90, 200, 250, 0.6));
  }
  50% {
    stroke-opacity: 0.7;
    stroke-width: 5px;
    filter: drop-shadow(0 0 12px rgba(90, 200, 250, 0.8));
  }
  100% {
    stroke-opacity: 1;
    stroke-width: 3px;
    filter: drop-shadow(0 0 6px rgba(90, 200, 250, 0.6));
  }
}

/deep/ .el-dialog {
  border-radius: 12px;
  overflow: hidden;

  .el-dialog__header {
    padding: 16px 20px;
    border-bottom: 1px solid #ebeef5;
  }

  .el-dialog__body {
    padding: 20px;
  }

  .el-dialog__footer {
    padding: 12px 20px;
    border-top: 1px solid #ebeef5;
  }
}

.seat-tooltip {
  position: fixed;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3); /* 增强阴影 */
  background-color: rgba(255, 255, 255, 0.95);
  z-index: 10000; /* 提高z-index确保在所有元素之上 */
  min-width: 200px;
  border: 2px solid rgba(0, 0, 0, 0.2); /* 更明显的边框 */
  pointer-events: auto; /* 确保鼠标事件生效 */
  transition: opacity 0.1s; /* 增加淡入效果 */
  animation: tooltip-bounce 0.3s; /* 添加弹出动画 */

  .tooltip-title {
    font-weight: 600;
    margin-bottom: 10px;
    font-size: 16px; /* 放大字号 */
    color: #303133;
    padding-bottom: 5px;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.1);
  }

  .tooltip-content {
    font-size: 13px;
    color: #606266;

    div {
      margin-bottom: 6px;
    }

    strong {
      font-weight: 600;
      margin-right: 5px;
      color: #303133; /* 加深标签文字颜色 */
    }
  }
}

@keyframes tooltip-bounce {
  0% { transform: scale(0.9); opacity: 0; }
  70% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}

/* 位置信息弹窗样式 */
/deep/ .position-info-dialog {
  .el-message-box {
    width: 480px;
  }

  .el-message-box__content {
    text-align: left;
  }

  pre {
    background: #f5f5f5 !important;
    padding: 10px !important;
    border-radius: 4px !important;
    font-size: 12px !important;
    border: 1px solid #ddd;
    overflow-x: auto;
    white-space: pre;
  }
}

/* 画布分析弹窗样式 */
/deep/ .canvas-analysis-dialog {
  .el-message-box {
    width: 600px;
  }

  .el-message-box__content {
    text-align: left;
    font-family: 'Courier New', monospace;
    line-height: 1.5;
    font-size: 13px;
    white-space: pre-line;
  }
}

/* 位置记录对话框样式 */
/deep/ .position-record-dialog {
  .el-message-box {
    width: 500px;
  }

  .el-message-box__content {
    text-align: left;
    line-height: 1.6;
    font-size: 14px;
    white-space: pre-line;
  }
}

/* 代码片段对话框样式 */
/deep/ .code-snippet-dialog {
  .el-message-box {
    width: 650px;
  }

  .el-message-box__content {
    text-align: left;
    font-family: 'Courier New', monospace;
    line-height: 1.5;
    font-size: 12px;
    white-space: pre-line;
    background: #f8f9fa;
    padding: 15px;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }
}

/* 原点标记样式 */
.origin-marker {
  z-index: 1000;
  pointer-events: none;

  line {
    animation: originPulse 2s ease-in-out infinite;
  }

  circle {
    animation: originBounce 1s ease-in-out infinite alternate;
  }

  text {
    font-family: 'Arial Black', Arial, sans-serif;
    text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8);
  }
}

@keyframes originPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

@keyframes originBounce {
  0% { transform: scale(1); }
  100% { transform: scale(1.1); }
}

/* 调试工具组样式 */
.debug-tools {
  position: relative;

  &::before {
    content: '🔧 调试工具';
    position: absolute;
    top: -20px;
    left: 0;
    font-size: 10px;
    color: #ff6b35;
    font-weight: bold;
    background: rgba(255, 107, 53, 0.1);
    padding: 2px 6px;
    border-radius: 4px;
    white-space: nowrap;
  }

  .el-button {
    border-color: #ff6b35 !important;

    &:hover {
      border-color: #ff8533 !important;
      background-color: rgba(255, 107, 53, 0.1) !important;
    }
  }
}

/* 添加苹果风格的弹性动画 */
@keyframes apple-bounce {
  0% { transform: scale(1); }
  45% { transform: scale(0.95); }
  80% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

/* 添加座位组样式 */
.seat-group {
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);

  &:hover {
    transform: translateY(-2px);
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.15));
    z-index: 10;

    .seat {
      stroke-width: 2px;
      stroke: #409eff;
    }
  }

  &.selected {
    z-index: 20;

    .seat {
      stroke: #007aff;
      stroke-width: 3px;
      filter: drop-shadow(0 0 10px rgba(0, 122, 255, 0.4));
    }
  }
}

@keyframes tooltip-bounce {
  0% { transform: scale(0.9); opacity: 0; }
  70% { transform: scale(1.05); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
