<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-13 11:39:13
 * @LastEditors: WangQi
 * @LastEditTime: 2023-11-16 10:09:49
-->
<template>
  <div class="common_table-container">
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-key="rowKey"
      :show-summary="isShowSummaryRow"
      :summary-method="summaryMethod || getSummary"
      :span-method="spanMethod"
      :cell-class-name="cellClassName"
      :row-class-name="rowClassName"
      :cell-style="cellStyle"
      :height="height"
      :default-expand-all="defaultExpandAll"
      :class="tableClassName"
      :header-cell-class-name="headerCellClassName"
      stripe
      border
      fit
      highlight-current-row
      style="width: 100%"
      @cell-mouse-enter="cellMouseEnter"
      @cell-mouse-leave="cellMouseLeave"
      @row-contextmenu="openMenu"
      @row-click="rowClick"
      @cell-click="cellClick"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @select="handleSelect"
      @select-all="handleSelectionChangeAll"
      @selection-change="handleSelectionChange"
      @doLayout="doLayout"
    >
      <el-table-column
        v-if="selection && fieldList && fieldList.length > 0"
        type="selection"
        :selectable="selectStatusInit"
        :reserve-selection="rowKey ? true : false"
        :width="isShowSummaryRow ? 50 : 26"
      />
      <el-table-column 
        v-if="isShowIndex && fieldList && fieldList.length > 0" 
        type="index" 
        width="40" 
      />
      <template v-for="(item, index) in fieldList">
        <el-table-column
          v-if="!noShowColumnArr.includes(item.field_code) && item.is_show > 0"
          :fixed="item.freeze_type == '' ? false : item.freeze_type"
          :label="item.field_name"
          :key="index"
          :sortable="item.is_sort > 0"
          :show-overflow-tooltip="item.show_tooltip > 0"
          :prop="item.field_code"
          :align="item.text_align"
          :width="item.is_fixed_colwidth ? item.field_width:''"
          :min-width="item.field_width ? item.field_width : ''"
          :render-header="(h, obj) => renderHeader(h, obj, index)"
        >
          <template slot-scope="scope">
            <template
              v-if="!isForm || !isEditTypeTable || !item.field_input_type"
            >
              <!-- 前后端请根据实际情况手动配置 -->
              <!-- 需要特殊处理的行 -->
              <template v-if="item.is_slot > 0">
                <!-- 具名插槽 当isSlot为1 需要特殊 处理 name 为field_code -->
                <!--
                eg: 1. 效期 后端返回 开始时间字段 和 结束时间字段
                    2. 需要特殊展示的单号 活动对象等
                    3. 点击事件
                    4. 超链接
                    5. 状态等tag
                    6. 预留 (图片)
                -->
                <slot
                  :name="item.field_code"
                  :row="scope.row"
                  :index="scope.$index"
                ></slot>
              </template>
              <template v-else>
                <!-- 查看详情的时候 当前字段不可编辑时执行这里 -->
                <span
                  v-if="item.field_input_type"
                  :key="item.field_code + '_' + scope.$index"
                >
                  {{ scope.row[`${item.field_code}_name`] }}
                </span>
                <!-- 正常的整数 负数 string -->
                <span
                  v-else-if="!item.field_type || item.field_type === 'string'"
                  :key="`${item.field_code}_string_${scope.$index}`"
                >
                  {{ scope.row[item.field_code] }}
                </span>
                <!-- 两位小数的 金额 -->
                <span
                  v-else-if="item.field_type === 'number'"
                  :key="`${item.field_code}_number_${scope.$index}`"
                >
                  {{ number_format(scope.row[item.field_code]) }}
                </span>
                <!-- 数字(千分符) int -->
                <span
                  v-else-if="item.field_type === 'int'"
                  :key="`${item.field_code}_int_${scope.$index}`"
                >
                  {{ number_format(scope.row[item.field_code], 0) }}
                </span>
                <!-- 数字(千分符) int(3位) -->
                <span v-else-if="item.field_type === 'int3'" :key="item.field_code+'_'+scope.$index">
                  {{
                    number_format(scope.row[item.field_code],3)
                  }}
                </span>
                <!-- 数字(千分符) int(4位) -->
                <span
                  v-else-if="item.field_type === 'int4'"
                  :key="`${item.field_code}_int4_${scope.$index}`"
                >
                  {{ number_format(scope.row[item.field_code], 4) }}
                </span>
                <!-- 数字(千分符) int(6位) -->
                <span
                  v-else-if="item.field_type === 'int6'"
                  :key="`${item.field_code}_int6_${scope.$index}`"
                >
                  {{ number_format(scope.row[item.field_code], 6) }}
                </span>
                <!-- 数字(千分符) int(8位) -->
                <span
                  v-else-if="item.field_type === 'int8'"
                  :key="`${item.field_code}_int8_${scope.$index}`"
                >
                  {{ number_format(scope.row[item.field_code], 8) }}
                </span>
                <!-- 时间(年月日)格式处理 -->
                <span
                  v-else-if="item.field_type === 'datetime'"
                  :key="`${item.field_code}_datetime_${scope.$index}`"
                >
                  {{ parseTime(scope.row[item.field_code], "{y}-{m}-{d}") }}
                </span>
                <!-- 时间格式处理 -->
                <span
                  v-else-if="item.field_type === 'time'"
                  :key="`${item.field_code}_time_${scope.$index}`"
                >
                  {{ parseTime(scope.row[item.field_code]) }}
                </span>
                <!-- 百分比格式处理 -->
                <span
                  v-else-if="item.field_type === 'percent'"
                  :key="`${item.field_code}_percent_${scope.$index}`"
                >
                  {{
                    scope.row[item.field_code]
                      ? formatFloat(scope.row[item.field_code])
                      : 0
                  }}%
                </span>
                <!-- 下载链接 -->
                <span
                  v-else-if="item.field_type === 'downUrl'"
                  :key="`${item.field_code}_downUrl_${scope.$index}`"
                >
                  <el-link
                    target="_blank"
                    @click="downHref(scope.row[item.field_code])"
                  >{{ downName(item.memo, item.field_name,scope.row[item.field_code],scope.row) }}</el-link
                  >
                </span>
                <!-- 内外部链接 -->
                <el-link
                  v-else-if="
                    /erLink/.test(item.field_type) && scope.row[item.field_code]
                  "
                  :href="
                    renderLink(scope.row[item.field_code], item, scope.row)
                  "
                  :target="item.field_type === 'outerLink' ? '_blank' : ''"
                  :key="`${item.field_code}_outerLink_${scope.$index}`"
                  type="primary"
                  style="line-height: 16px; vertical-align: baseline"
                >
                  {{
                    convertStringToObj(item["memo"])["linkLabel"] ||
                      scope.row[item.field_code]
                  }}
                </el-link>
                <!-- 查看多张图片 -->
                <template
                  v-else-if="
                    item.field_type === 'pic' && scope.row[item.field_code]
                  "
                >
                  <span
                    v-for="(temp, index) in filterBoolObj(
                      scope.row[item.field_code]
                    )"
                    :key="index"
                  >
                    <el-image
                      :key="`${item.field_code}_pic_${scope.$index}`"
                      :src="BASE_CDN_API + temp"
                      :alt="scope.row[item.field_code] || ''"
                      fit="scale-down"
                    />
                  </span>
                </template>
                <!-- 查看多个上传文件 -->
                <template
                  v-else-if="
                    item.field_type === 'files' && scope.row[item.field_code]
                  "
                >
                  <a
                    @click="
                      handleOpenDialog(
                        filterBoolObj(scope.row[item.field_code]).join(',')
                      )
                    "
                  >查看文件</a
                  >
                </template>
                <template
                  v-else-if="
                    item.field_type === 'multipletips' &&
                      scope.row[item.field_code] &&
                      +convertStringToObj(item['memo'])['splitNum'] === 2
                  "
                >
                  <el-popover
                    :width="
                      filterBoolObj(scope.row[item.field_code]).length > 4
                        ? '270'
                        : '135'
                    "
                    placement="left"
                    trigger="hover"
                  >
                    <el-row :gutter="8">
                      <el-col
                        v-for="(temp, index) in filterBoolObj(
                          scope.row[item.field_code]
                        )"
                        :key="index"
                        :span="
                          scope.row[item.field_code] &&
                            filterBoolObj(scope.row[item.field_code]).length > 4
                            ? 12
                            : 24
                        "
                      >
                        {{ temp }}
                      </el-col>
                    </el-row>
                    <span
                      v-show="
                        filterBoolObj(scope.row[item.field_code]) &&
                          filterBoolObj(scope.row[item.field_code]).length > 1
                      "
                      slot="reference"
                      :class="['primarycolor', 'cp']"
                    >
                      ({{ filterBoolObj(scope.row[item.field_code]).length }}){{
                        filterBoolObj(scope.row[item.field_code])[0]
                      }}</span
                      >
                  </el-popover>
                  <span
                    v-show="
                      scope.row[item.field_code] &&
                        filterBoolObj(scope.row[item.field_code]).length == 1
                    "
                    class="primarycolor cp"
                  >{{ filterBoolObj(scope.row[item.field_code])[0] }}</span
                  >
                </template>
                <template
                  v-else-if="
                    item.field_type === 'multipletips' &&
                      scope.row[item.field_code] &&
                      +convertStringToObj(item['memo'])['splitNum'] === 4
                  "
                >
                  <el-popover
                    :width="
                      filterBoolObj(scope.row[item.field_code]).length > 1
                        ? '600'
                        : '150'
                    "
                    popper-class="nickname-tooltip-container"
                    placement="right"
                    trigger="click"
                  >
                    <table class="custome-show-tip-table">
                      <tr
                        v-for="(temp, index) in filterBoolObj(
                          scope.row[item.field_code]
                        )"
                        v-if="
                          filterBoolObj(scope.row[item.field_code]).length >
                            4 && index % 4 === 0
                        "
                        :key="index"
                      >
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[index] ==
                              null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[index]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[
                              index + 1
                            ] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[
                                index + 1
                              ]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[
                              index + 2
                            ] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[
                                index + 2
                              ]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[
                              index + 3
                            ] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[
                                index + 3
                              ]
                          }}
                        </td>
                      </tr>
                      <tr
                        v-if="
                          filterBoolObj(scope.row[item.field_code]).length >
                            1 &&
                            filterBoolObj(scope.row[item.field_code]).length <= 4
                        "
                      >
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code]) == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[0]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[1] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[1]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[2] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[2]
                          }}
                        </td>
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[3] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[3]
                          }}
                        </td>
                      </tr>
                      <tr
                        v-if="
                          filterBoolObj(scope.row[item.field_code]).length === 1
                        "
                      >
                        <td>
                          {{
                            filterBoolObj(scope.row[item.field_code])[0] == null
                              ? ""
                              : filterBoolObj(scope.row[item.field_code])[0]
                          }}
                        </td>
                      </tr>
                    </table>
                    <span slot="reference" class="primarycolor cp">
                      {{
                        filterBoolObj(scope.row[item.field_code]).length > 1
                          ? `(${
                            filterBoolObj(scope.row[item.field_code]).length
                          })`
                          : ""
                      }}
                      {{
                        filterBoolObj(scope.row[item.field_code])[0] || "全部"
                      }}
                    </span>
                  </el-popover>
                </template>
                <tag
                  v-else-if="
                    item.field_type === 'statusTag' &&
                      scope.row[item.field_code] !== undefined &&
                      scope.row[item.field_code] !== null
                  "
                  :key="`${item.field_code}_statusTag_${scope.$index}`"
                  :scene="
                    scope.row[convertStringToObj(item['memo'])['tagStyle']]
                  "
                >
                  {{ scope.row[convertStringToObj(item["memo"])["tagName"]] }}
                </tag>
                <span v-else :key="`${item.field_code}_default_${scope.$index}`">
                  {{ scope.row[item.field_code] }}
                </span>
              </template>
            </template>
            <template v-else>
              <template v-if="!item.field_input_type">
                <!-- 前后端请根据实际情况手动配置 -->
                <!-- 需要特殊处理的行 -->
                <template v-if="item.is_slot > 0">
                  <!-- 具名插槽 当isSlot为1 需要特殊 理 name 为field_code -->
                  <!--
                eg: 1. 效期 后端返回 开始时间字段 和 结束时间字段
                    2. 需要特殊展示的单号 活动对象等
                    3. 点击事件
                    4. 超链接
                    5. 状态等tag
                    6. 预留 (图片)
                -->
                  <slot
                    :name="item.field_code"
                    :row="scope.row"
                    :index="scope.$index"
                  ></slot>
                </template>
                <template v-else>
                  <!-- 正常的整数 负数 string -->
                  <span
                    v-if="!item.field_type || item.field_type === 'string'"
                    :key="`${item.field_code}_string_${scope.$index}`"
                  >
                    {{ scope.row[item.field_code] }}
                  </span>
                  <!-- 两位小数的 金额 -->
                  <span
                    v-else-if="item.field_type === 'number'"
                    :key="`${item.field_code}_number_${scope.$index}`"
                  >
                    {{ number_format(scope.row[item.field_code]) }}
                  </span>
                  <!-- 数字(千分符) int -->
                  <span
                    v-else-if="item.field_type === 'int'"
                    :key="`${item.field_code}_int_${scope.$index}`"
                  >
                    {{ number_format(scope.row[item.field_code], 0) }}
                  </span>
                  <!-- 数字(千分符) int(4位) -->
                  <span
                    v-else-if="item.field_type === 'int4'"
                    :key="item.field_code + '_' + scope.$index"
                  >
                    {{ number_format(scope.row[item.field_code], 4) }}
                  </span>
                  <!-- 数字(千分符) int(6位) -->
                  <span
                    v-else-if="item.field_type === 'int6'"
                    :key="`${item.field_code}_int6_${scope.$index}`"
                  >
                    {{ number_format(scope.row[item.field_code], 6) }}
                  </span>
                  <!-- 数字(千分符) int(8位) -->
                  <span
                    v-else-if="item.field_type === 'int8'"
                    :key="`${item.field_code}_int8_${scope.$index}`"
                  >
                    {{ number_format(scope.row[item.field_code], 8) }}
                  </span>
                  <!-- 时间(年月日)格式处理 -->
                  <span
                    v-else-if="item.field_type === 'datetime'"
                    :key="`${item.field_code}_datetime_${scope.$index}`"
                  >
                    {{ parseTime(scope.row[item.field_code], "{y}-{m}-{d}") }}
                  </span>
                  <!-- 时间格式处理 -->
                  <span
                    v-else-if="item.field_type === 'time'"
                    :key="`${item.field_code}_time_${scope.$index}`"
                  >
                    {{ parseTime(scope.row[item.field_code]) }}
                  </span>
                  <!-- 百分比格式处理 -->
                  <span
                    v-else-if="item.field_type === 'percent'"
                    :key="`${item.field_code}_percent_${scope.$index}`"
                  >
                    {{
                      scope.row[item.field_code]
                        ? formatFloat(scope.row[item.field_code])
                        : 0
                    }}%
                  </span>
                  <el-link
                    v-else-if="
                      /erLink/.test(item.field_type) &&
                        scope.row[item.field_code]
                    "
                    :key="`${item.field_code}_outerLink_${scope.$index}`"
                    :href="
                      renderLink(scope.row[item.field_code], item, scope.row)
                    "
                    :target="item.field_type === 'outerLink' ? '_blank' : ''"
                    type="primary"
                    style="line-height: 16px; vertical-align: baseline"
                  >
                    {{
                      convertStringToObj(item["memo"])["linkLabel"] ||
                        scope.row[item.field_code]
                    }}
                  </el-link>
                  <template
                    v-else-if="
                      item.field_type === 'pic' && scope.row[item.field_code]
                    "
                  >
                    <span
                      v-for="(temp, index) in filterBoolObj(
                        scope.row[item.field_code]
                      )"
                      :key="index"
                    >
                      <el-image
                        :key="`${item.field_code}_pic_${scope.$index}_${index}`"
                        :src="BASE_CDN_API + temp"
                        :alt="scope.row[item.field_code] || ''"
                        fit="scale-down"
                      />
                    </span>
                  </template>
                  <!-- 查看多个上传文件 -->
                  <template
                    v-else-if="
                      item.field_type === 'files' && scope.row[item.field_code]
                    "
                  >
                    <a
                      @click="
                        handleOpenDialog(
                          filterBoolObj(scope.row[item.field_code]).join(',')
                        )
                      "
                    >查看文件</a
                    >
                  </template>
                  <tag
                    v-else-if="
                      item.field_type === 'statusTag' &&
                        (scope.row[item.field_code] !== undefined ||
                        scope.row[item.field_code] !== null)
                    "
                    :key="`${item.field_code}_statusTag_${scope.$index}`"
                    :scene="
                      scope.row[convertStringToObj(item['memo'])['tagStyle']]
                    "
                  >
                    {{ scope.row[convertStringToObj(item["memo"])["tagName"]] }}
                  </tag>
                  <span v-else :key="`${item.field_code}_default_${scope.$index}`">
                    {{ scope.row[item.field_code] }}
                  </span>
                </template>
              </template>
              <template v-else>
                <jj-form-item
                  :key="item.field_code + '_' + scope.$index"
                  :item="
                    typeToObject(
                      item.field_value_type || 'input',
                      scope.row,
                      item
                    )
                  "
                  v-bind="
                    typeToObject(
                      item.field_value_type || 'input',
                      scope.row,
                      item
                    )
                  "
                  :value="scope.row[item.field_code]"
                  @input="handleInput($event, item.field_code, scope.row)"
                />
              </template>
            </template>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu
      ref="headerMenu"
      :method="fieldFnMethod"
      :offset-x="offsetX"
      :offset-y="offsetY"
      :field-list="fieldList"
      @refresh="getList"
    />
    <pagination
      v-show="total > 0 && isShowListPager"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 查看多个上传文件弹框 -->
    <LookUploadFile ref="LookUploadFile" :upload-files="file_urls" />
  </div>
</template>

<script>
import { GetUserListField } from '@/api/erpCommon'
import numberPrecision from 'number-precision'
import { amountFormat, number_format, parseTime, deepClone, commonSumMethod } from '@/utils/index'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import LookUploadFile from '@/components/LookUploadFile'
import scrollTopTable from '@/utils/mixins/scrollTopTable.js'
export default {
  name: 'CommonTable',
  components: { HeaderContextmenu, Pagination, LookUploadFile },
  mixins: [scrollTopTable],
  props: {
    list: {
      type: Array
    },
    fieldConf: {
      type: Object,
      default: () => {}
    },
    tableKey: {
      type: [Number, String],
      default: 0
    },
    // 不显示该列数据 field_code
    noShowColumnArr: {
      type: Array,
      default: () => []
    },
    listLoading: {
      type: Boolean
    },
    selection: {
      // 是否显示复选框
      type: Boolean
    },
    isShowIndex: {
      // 是否显示索引号
      type: Boolean,
      default: false
    },
    rowKey: {
      // 回显的筛选字段
      type: String
    },
    cellClassName: {
      type: [Function, String]
    },
    rowClassName: {
      type: [Function, String]
    },
    cellStyle: {
      type: [Function, String]
    },
    selectInit: {
      type: Function
    },
    summaryMethod: {
      type: Function
    },
    total: {
      type: Number
    },
    height: {
      type: [Number, String]
    },
    offsetY: {
      type: Number,
      default: 40
    },
    offsetX: {
      type: Number,
      default: 20
    },
    tableClassName: {
      type: String,
      default: 'tableStyle2'
    },
    headerCellClassName: {
      type: [Function, String],
      default: 'headerstyle2'
    },
    listQuery: {
      type: Object,
      default: () => {
        return {
          page_size: 50,
          page_no: 1
        }
      }
    },
    // 是否是可编辑型表格 开启后需要在动态表头进行配置
    // 用以区分编辑新增 查看
    isEditTypeTable: {
      type: Boolean,
      default: false
    },
    // 是否是表格嵌套表单
    isForm: {
      type: Boolean,
      default: false
    },
    // 动态表头配置：方法名
    fieldConfMethod: {
      type: String,
      default: ''
    },
    isShowListPager: {
      // 是否显示分页器
      type: Boolean,
      default: true
    },
    spanMethod: {
      type: Function,
      default: () => {}
    },
    defaultExpandAll: {
      // 是否树结构展开
      type: Boolean,
      default: false
    }

  },
  data() {
    return {
      routeName: '',
      multipleSelection: [],
      isShowSummary: false,
      visible: true, //
      BASE_CDN_API: process.env.BASE_CDN_API,
      editArray: [], // 修改数据行汇总数组 需要支持切换分页也保留之前页数据
      fieldFnMethod: '',
      fieldList: [],
      isHaveFieldConfList: false, // 是否有通过fieldConf传入的field_list
      isHaveMethod: false, // 是否有通过fieldConfMethod传入
      isHaveConfFieldMethod: false, // 是否有通过fieldConf传入的function_method
      file_urls: '', // 多个上传文件地址
      count: 0
    }
  },
  computed: {
    // 方法返回字段内：是否配置需要合计列
    isMethodReturnsShowSummary() {
      const filterSumList = this.fieldList.filter(el => el.is_sum === 1)
      return filterSumList && filterSumList.length > 0
    },
    // 是否显示合计行
    isShowSummaryRow() {
      return this.isShowSummary || this.isMethodReturnsShowSummary
    },
    /**
     * @description: 下载名处理
     * @param {*}
     * @return {*}
     */
    downName() {
      return function(memo, field_name, url, row) {
        if (!url) return
        // {"fileCode":"下载链接文件名字段","customName":"自定义文件名称"}
        const obj = this.convertStringToObj(memo)
        if (obj['fileCode']) {
          return row[obj['fileCode']]
        }
        if (obj['customName']) {
          return obj['customName']
        }
        return field_name
      }
    }
  },
  watch: {
    list: function(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.$nextTick(() => {
          this.$refs.table.doLayout()
        })
      }
    },
    'fieldConf.field_list': {
      handler(newValue, oldValue) {
        if (newValue && newValue !== oldValue) {
          this.isHaveFieldConfList = true
          this.getFieldData()
        }
      },
      immediate: true
    },
    fieldConfMethod: {
      handler(newValue, oldValue) {
        if (newValue && newValue !== oldValue) {
          this.isHaveMethod = true
          this.getFieldData()
        }
      },
      immediate: true
    },
    'fieldConf.function_method': {
      handler(newValue, oldValue) {
        if (newValue && newValue !== oldValue) {
          this.isHaveConfFieldMethod = true
          this.getFieldData()
        }
      },
      immediate: true
    },
    summaryMethod: {
      handler(newValue, oldValue) {
        if (newValue && !this.isEmptyFunction(newValue)) {
          this.isShowSummary = true
        } else {
          this.isShowSummary = false
        }
      },
      immediate: true
    }
  },
  created() {
  },
  mounted() {
    this.callMethod()
    this.bodyWrapper = this.$refs.table.bodyWrapper
  },
  methods: {
    formatFloat(num) {
      return num && numberPrecision.times(num, 100)
    },
    deepClone,
    parseTime,
    amountFormat,
    number_format,
    commonSumMethod,
    getList() {
      const data = {
        tableListQuery: this.listQuery
      }
      // 如果传入表名的方式，修改的时候重新获取一下查询列表的方式
      if (this.isHaveMethod || this.isHaveConfFieldMethod) {
        this.getFieldList()
      }
      // 分页的时候，滚动条恢复到顶部
      setTimeout(() => {
        this.$refs.table.bodyWrapper && this.$refs.table.bodyWrapper.scrollTo(0, 0)
      }, 500)
      this.$emit('refresh', data)
    },
    typeOf(val) {
      return typeof val
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    rowClick(row, column, event) {
      this.$emit('rowClick', { row, column, event })
      if (window.outerWidth < 500) {
        this.$emit('rightMenuOperation', { row, column, event })
      }
    },
    // 获取动态表头数据
    getFieldData() {
      // 场景一：有通过fieldConf传入的field_list，直接赋值fieldList，无需调接口获取
      if (this.isHaveFieldConfList) {
        this.$set(this, 'fieldList', this.fieldConf.field_list)
        this.$set(this, 'fieldFnMethod', this.fieldConf.function_method)
      }
      // 场景二：传方法名fieldConfMethod，调接口获取field_list
      else if (this.isHaveMethod) {
        this.$set(this, 'fieldFnMethod', this.fieldConfMethod)
        if (!this.isHaveConfFieldMethod) this.getFieldList()
      }
      // 场景三：传fieldConf.function_method，调接口获取field_list
      else if (this.isHaveConfFieldMethod) {
        this.$set(this, 'fieldFnMethod', this.fieldConf.function_method)
        if (!this.isHaveMethod) this.getFieldList()
      }
    },
    /**
     * @description: 无field_list列表：通过动态表头方法名获取
     * @param {*} 方法名
     * @return {*} field_list列表
     */
    getFieldList() {
      GetUserListField({ function_method: this.fieldFnMethod }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'fieldList', response.data.res_content.field_list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*} row
     * @param {*} column
     * @param {*} event
     * @return {*}
     */
    openMenu(row, column, event) {
      // if( '_isDisabled' in row ) { // 含有_isDisabled 证明含有禁选选项
      //   row._isDisabled && this.$refs.table.toggleRowSelection(row, true); // 选中当前行 只选中 不能取消 改为false 即��实现 当前禁选的话不执行
      // }else{
      //   this.$refs.table.toggleRowSelection(row, true);
      // }
      this.$emit('rightMenuOperation', { row, column, event })
    },
    handleSelect(selection, row) {
      this.multipleSelection = selection
      this.$emit('selection', this.multipleSelection, row)
    },
    /**
     * @description: 多选
     * @param {*} val
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
      this.$emit('getSelectionData', this.multipleSelection)
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(val) {
      this.$emit('handleSelectionChangeAll', val)
    },
    /**
     * @description: 重新布局
     * @param {*}
     * @return {*}
     */
    doLayout() {
      this.$refs.table.doLayout()
    },
    /**
     * @description:  CheckBox 是否可以勾选
     * @param {*}
     * @return {*}
     */
    selectStatusInit(row, index) {
      if (
        this.isFucntion(this.selectInit) &&
        !this.isEmptyFunction(this.selectInit)
      ) {
        const bol = this.selectInit(row, index)
        row['_isDisabled'] = bol
        return bol
      } else {
        return true
      }
    },
    /**
     * @description: 接收父组件的注册事件
     * @param {*}
     * @return {*}
     */
    callMethod() {
      this.$on('tableclearSelection', res => {
        this.multipleSelection = []
        this.tableclearSelection()
      })
    },
    /**
     * @description: 清除列表选中
     * @param {*}
     * @return {*}
     */
    tableclearSelection() {
      this.multipleSelection = []
      this.$refs.table.clearSelection() // 删除后清空之前选择的数据
    },
    /**
     * @description: 是否是函数
     * @param {*}
     * @return {*}
     */
    isFucntion(func) {
      if (Object.prototype.toString.call(func) !== '[object Function]') {
        return false
      }
      return true
    },
    /**
     * @description: 是否是空函数
     * @param {*} func
     * @return {*}
     */
    isEmptyFunction(func) {
      let str = func.toString().replace(/\s+/g, '')
      str = str.match(/{.*}/g)[0]
      return str === '{}'
    },
    /**
     * @description: 鼠标移入事件
     * @param {*} row
     * @param {*} column
     * @param {*} cell
     * @return {*}
     */
    cellMouseEnter(row, column, cell) {
      this.$emit('cellMouseEnter', { row, column, cell })
    },
    /**
     * @description: 鼠标移出事件
     * @param {*} row
     * @param {*} column
     * @param {*} cell
     * @return {*}
     */
    cellMouseLeave(row, column, cell) {
      this.$emit('cellMouseLeave', { row, column, cell })
    },
    cellClick(row, column, cell, event) {
      this.$emit('cellClick', { row, column, cell, event })
    },
    /**
     * @description: 当前行点亮
     * @param {*} data
     * @return {*}
     */
    setCurrentRow(data) {
      if (data && Object.prototype.toString.call(data) !== '[object Array]') {
        this.$nextTick(() => {
          this.list && this.list.length > 0 && this.$refs.table.setCurrentRow(data)
        })
      }
    },
    /**
     * @description: 将字符串转为json对象
     * @param {*}
     * @return {*}
     */
    convertStringToObj(str) {
      // 此处使用try catch 防止 json.parse 报错 导致程序出错
      try {
        return str && typeof str === 'string' ? eval('(' + str + ')') : {}
      } catch (error) {
        return {}
      }
    },

    /**
     * @description: 渲染链接
     * @param {*}
     * @return {*}
     */
    renderLink(baseurl, item, scopeRow) {
      const memoObj = this.convertStringToObj(item['memo']) || {}
      // 如何判定memo拓展字段中都是url需要的字段 暂时无法确定
      // return baseurl ? `${baseurl}/?${this.parseMemoToJoinUrl(memoObj)}` : '###'
      return item.field_type === 'innerLink' ? this.parseMemoToJoinUrl(memoObj, scopeRow) : this.parseMemoToOuterLink(memoObj, baseurl)
    },
    /**
     * @description: 转化memo拼接到需要跳转的url
     * @param {*} item 配置memo项json转的对象
     * @param {*} scopeRow 当前行数据
     * @return {*}
     */
    parseMemoToJoinUrl(item, scopeRow) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { path, ..._router } = item
      const queryParams = []
      // 容错在配置memo 跳转路由没有加斜杠问题
      path && queryParams.push(`#${path.slice(0, 1) === '/' ? '' : '/'}${path}?`)
      for (const key in _router) {
        if (_router.hasOwnProperty(key)) {
          // id 特殊处理 idcode就是Id 是选择使用行数据中哪个字段来给查询详情时id赋值
          /**
           *  注：如果传入的不是 idcode 而是其他变量id,需要用 ${} 包裹
           *  例如：{path: '/finance/financReportFormsDetail', report_id: '${report_id}', flag: '3', backPath: '/nc/commonList/finance/GenerateReportManager/generateReportManagerTableList'}
           */
          const reg = /^\$\{((?!\{).)*\}$/
          // 正则判断当前 memo 配置中是否有 ${} 自定义的变量，如果有 val 值就获取scopeRow变量的值，如果没有就直接取 key 值
          const val = reg.test(_router[key]) ? scopeRow[key] : _router[key]
          queryParams.push(`${key === 'idcode' ? 'id' : key}=${key === 'idcode' ? scopeRow[_router[key]] || scopeRow['id'] || '' : val || ''}`)
        }
      }
      queryParams.push(`t=${+new Date()}`)
      return queryParams.join('&')
    },
    /**
     * @description: 外部链接拼接
     * @param {*}
     * @return {*}
     */
    parseMemoToOuterLink(item, url) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { iscdnTypeDownload } = item
      return iscdnTypeDownload ? this.BASE_CDN_API + url : url
    },
    /**
     * @description: 渲染链接
     * @param {*}
     * @return {*}
     */
    handleOpenDialog(file_urls) {
      this.$set(this, 'file_urls', file_urls)
      this.$refs.LookUploadFile.openDialog()
    },
    /**
     * @description: 修改表单列表单行对应值
     * @param {*}
     * @return {*}
     */
    handleInput(val, key, item) {
      if (!this.isForm) return false
      Object.assign(item, { [key]: val })
      // 简陋版 不做对比diff 只要修改就进行保存
      this.editArray.push(item)
      this.$emit('getEditList', [...this.editArray])
      // todo 待做 升级版 比对原先数据 对比到字段 值修改后再保存
    },
    /**
     * @description: 将表单元素转换成form-item需要解析的对象
     * @param {*} type 类型 input 等
     * @param {*} row 当前行数据
     * @param {*} key 当前列配置
     * @return {*}
     */
    typeToObject(type, row, item) {
      if (item) {
        const { field_code, field_data_value } = item
        const temp = {}
        Object.assign(temp, {
          type,
          value: row[field_code],
          rules: []
        })

        type === 'text' && (temp['type'] = 'input')
        type === 'select' && (temp['dataSourceCode'] = field_data_value)
        return temp
      }
    },
    /**
     * @description: 多值展开值过滤
     * @param {*}
     * @return {*}
     */
    filterBoolObj(obj) {
      // 判断是否是数组 还是字符串
      if (typeof obj === 'object') {
        return obj && obj.filter(item => item) || []
      } else {
        // 字符串用逗号分隔
        return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
      }
    },
    /**
     * @description: 下载链接处理
     * @param {*}
     * @return {*}
     */
    downHref(url) {
      if (url.includes(',')) {
        const urls = url.split(',')
        urls.forEach(url => {
          window.open(url)
        })
      } else {
        const jumpLink = url.includes('http') ? url : this.BASE_CDN_API + url
        window.open(jumpLink)
      }
    },
    /**
     * @description: 表头自定义info  memo格式：{"isHeaderInfo":true,"HeaderInfo":"xxxxx"}
     * @param {*}
     * @return {*}
     */
    renderHeader(h, { column, $index }, index) {
      const objData = this.fieldList[index]
      const isHeaderInfo = objData['memo'] && this.convertStringToObj(objData['memo'])['isHeaderInfo']
      const label = objData.field_name
      const content = objData['memo'] && this.convertStringToObj(objData['memo'])['HeaderInfo']
      if (isHeaderInfo) {
        // 将多行的字符串转换为一个带有多个<span>的数组
        const lines = content.split('\n').map(line => {
          return h('span', {}, [line, h('br')])
        })
        return (
          <div>
            <el-tooltip
              class='item'
              effect='dark'
              placement='top-start'
              open-delay={500}
            >
              <span slot='content'>{lines}</span>
              <span>{label} <i class='el-icon-info' /></span>
            </el-tooltip>
          </div>
        )
      } else {
        return (
          <span>{label}</span>
        )
      }
    },
    getSummary({ columns, data }) {
      const sumList = this.isMethodReturnsShowSummary ? this.commonSumMethod(columns, data, this.fieldList) : []
      return sumList
    },

  }
}
</script>

<style lang="scss" scoped>
.recombination_body .pagination-container {
  margin-top: 6px;
}
</style>
<style lang="scss">
.el-tooltip__popper {
  max-width: 500px;
}
</style>
