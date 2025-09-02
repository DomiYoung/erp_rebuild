<!--
 * @Author: etong
 * @Date: 2021-08-05 14:34:12
 * @LastEditTime: 2021-08-05 15:20:58
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\CommonTable\test1.vue
 * Think first, Program later
-->
        <div class="common_table-container">
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-key="rowKey"
      :show-summary="isShowSummary"
      :summary-method="summaryMethod"
      :cell-class-name="cellClassName"
      :height="height"
      :class="tableClassName"
      :header-cell-class-name="headerCellClassName"
      stripe
      border
      fit
      highlight-current-row
      style="width: 100%;"
      @cell-mouse-enter="cellMouseEnter"
      @cell-mouse-leave="cellMouseLeave"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @select-all="handleSelectionChangeAll"
      @selection-change="handleSelectionChange"
      @doLayout="doLayout">
      <el-table-column
        v-if="selection"
        :selectable="selectStatusInit"
        :reserve-selection="rowKey?true:false"
        :width="isShowSummary ? 40 : 26"
        type="selection"
      />
      <el-table-column
        v-if="isShowIndex"
        type="index"
        width="40"/>

      <template v-for="(item, index) in fieldConf.field_list">
        <el-table-column
          v-if="!noShowColumnArr.includes(item.field_code) && item.is_show > 0"
          :fixed="item.freeze_type == '' ? false : item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="item.is_sort> 0"
          :show-overflow-tooltip="item.show_tooltip > 0"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <CommonTableItem :item="item" :scope-row="scope" />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu
      ref="headerMenu"
      :method="fieldConf.function_method"
      :offset-x="offsetX"
      :offset-y="offsetY"
      @refresh="getList"
    />
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
