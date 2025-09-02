<template>
  <!-- 备案货品汇总列表 -->
  <div class="app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-input
            v-trim v-model="listQuery.sku_no"
            placeholder="请输入备案编号"
            clearable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.wdt_spec_no"
            placeholder="请输入旺店通编码"
            clearable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.product_barcode"
            placeholder="请输入货品条码"
            clearable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="listQuery.product_name"
            placeholder="请输入货品名称"
            clearable
            class="filter-item"
            style="width: 180px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-row class="w100">
            <el-col :span="6">
              <el-button
                v-waves
                class="filter-item"
                type="primary"
                icon="el-icon-search"
                @click="handleFilter"
              />
            </el-col>
            <el-col :span="18" align="right">
              <!-- <el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                type="primary"
                round
                icon="el-icon-plus"
                @click="handleImport"
                >新建</el-button
              > -->
              <el-button
                v-waves
                :icon="csvFlag ? 'el-icon-loading' : 'el-icon-download'"
                :disabled="csvFlag"
                class="filter-item hasIcon-btn"
                type="default"
                round
                @click="handleDownload"
              >导出</el-button
              >
            </el-col>
          </el-row>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="备案条码" prop="barcode">
                  <el-input
                    v-trim v-model="listQuery.barcode"
                    placeholder="请输入"
                    clearable
                    filterable
                    class="filter-item"
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="海关编码" prop="hs_code">
                  <el-input
                    v-trim v-model="listQuery.hs_code"
                    placeholder="请输入"
                    clearable
                    filterable
                    class="filter-item"
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="保质期" prop="validity_day_begin">
                  <el-row>
                    <el-col :span="8">
                      <el-input
                        v-trim v-model="listQuery.validity_day_begin"
                        placeholder="请输入"
                        onkeyup="this.value=this.value.replace(/\D/g,'')"
                        clearable
                        filterable
                        class="filter-item"
                        @keyup.enter.native="handleFilter"
                      />
                    </el-col>
                    <el-col :span="2" class="text-center">
                      <span style="vertical-align: -5px;">至</span>
                    </el-col>
                    <el-col :span="8">
                      <el-input
                        v-trim v-model="listQuery.validity_day_end"
                        placeholder="请输入"
                        onkeyup="this.value=this.value.replace(/\D/g,'')"
                        clearable
                        filterable
                        class="filter-item"
                        @keyup.enter.native="handleFilter"
                      />
                    </el-col>
                    <el-col :span="6" class="text-align-right">
                      <el-checkbox
                        v-trim v-model="listQuery.is_expire"
                        true-label="1"
                        false-label="0"
                        style="vertical-align: -5px;"
                      >长期有效</el-checkbox
                      >
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item label="" prop="is_oak">
                  <el-checkbox
                    v-trim v-model="listQuery.is_oak"
                    true-label="1"
                    false-label="0"
                  >过滤OAK货品缺失数据</el-checkbox
                  >
                </el-form-item>
                <el-form-item label="" prop="not_is_oak">
                  <el-checkbox
                    v-trim v-model="listQuery.not_is_oak"
                    true-label="1"
                    false-label="0"
                  >仅看OAK货品缺失数据</el-checkbox
                  >
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <div v-for="(item, index) in status_list" :key="index">
                  <el-form-item :label="item.label" :prop="item.prop">
                    <el-checkbox
                      v-trim v-model="item.checkAll"
                      :name="item.name"
                      class="filter-item check-all"
                      @change="handleCheckAllChange"
                    >全部</el-checkbox
                    >
                    <el-checkbox-group
                      v-trim v-model="item.list"
                      class="filter-item"
                      @change="handleCheckedStatusChange(item.list, item.name)"
                    >
                      <el-checkbox
                        v-for="data in item.checkList"
                        :key="data.value"
                        :label="data.value"
                      >{{ data.label }}</el-checkbox
                      >
                    </el-checkbox-group>
                  </el-form-item>
                </div>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="validity_days" slot-scope="slotProps">
        <span v-if="slotProps.row.is_expire > 0">长期有效</span>
        <span v-else>{{ slotProps.row.validity_days }}天</span>
      </template>
      <template slot="bh_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row, 'bh')[1]" class="cp" @click="handleOpenDetail(slotProps.row, 'bh')">
          {{ changeType(slotProps.row, "bh")[0] }}
        </tag>
      </template>
      <template slot="sq_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row, 'sq')[1]" class="cp" @click="handleOpenDetail(slotProps.row, 'sq')">
          {{ changeType(slotProps.row, "sq")[0] }}
        </tag>
      </template>
      <template slot="cn_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row, 'cn')[1]" class="cp" @click="handleOpenDetail(slotProps.row, 'cn')">
          {{ changeType(slotProps.row, "cn")[0] }}
        </tag>
      </template>
    </CommonTable>
  </div>
</template>

<script>
import {
  GetGoodsSummaryList,
  ExportWmsGoodsSummary
} from '@/api/bhStockControl/recordedGoodsSummaryList'
import { GetBaseDataByCondition, GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import '@/styles/bhStockControl/index.scss'
export default {
  name: 'RecordedGoodsSummaryList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time: '', // 修改日期
      time1: '', // 建单日期
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogVisibleAdd: false, //
      dialogVisibleMul: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        barcode: '',
        wdt_spec_no: '',
        is_expire: 0,
        hs_code: '',
        not_is_oak: 0,
        is_oak: 0,
        bh_states: '',
        sq_states: '',
        cn_states: '',
        product_barcode: '',
        validity_day_begin: '',
        validity_day_end: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      skuTypeList: [],
      skuStateList: [],
      titleName: '批量编辑',
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      isShowSelection: false, // 是否显示选中项顶部显示栏
      multipleSelection: [],
      flag: 1, // 1 单选 2 批量
      btnPrev: false,
      btnNext: false,
      baseInfo: {},
      isValidityList: [
        {
          name: '是',
          value: 1
        },
        {
          name: '否',
          value: 0
        }
      ],
      wms_record_status_list: [
        {
          name: '正常',
          value: 1
        },
        {
          name: '锁定',
          value: 0
        }
      ],
      csvFlag: false, // 导出
      status_list: [
        {
          name: 'bh',
          label: '保宏状态',
          prop: 'bh_states',
          checkAll: false,
          checkList: [
            { label: '已备案', value: 1 },
            { label: '未备案', value: 0 }
          ],
          list: []
        },
        {
          name: 'sq',
          label: '商丘状态',
          prop: 'sq_states',
          checkAll: false,
          checkList: [
            { label: '已备案', value: 1 },
            { label: '未备案', value: 0 }
          ],
          list: []
        },
        {
          name: 'cn',
          label: '菜鸟状态',
          prop: 'cn_states',
          checkAll: false,
          checkList: [
            { label: '已备案', value: 1 },
            { label: '未备案', value: 0 }
          ],
          list: []
        }
      ],
      warehouse_no: ''
    }
  },
  computed: {},
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        this.isShowSelection = newVal.length > 0
      },
      deep: true
    },
    status_list: {
      handler(value) {
        if (value) {
          value.forEach(item => {
            const length = item.checkList.length
            if (item.list) {
              const statusList = deepClone(item.list)
              if (
                statusList.length == 0 ||
                statusList.length == length
              ) {
                this.listQuery[`${item.name}_states`] = ''
              } else {
                this.listQuery[`${item.name}_states`] = statusList.join('')
              }
            }
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    deepClone,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.time = ''
      this.$set(this.listQuery, 'validity_day_end', '')
      this.$set(this.listQuery, 'is_expire', 0)
      this.status_list.forEach(item => {
        item.list = []
        item.checkAll = false
      })
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery.validity_day_begin &&
        (listQuery.validity_day_begin = listQuery.validity_day_begin)
      this.listQuery.validity_day_end &&
        (listQuery.validity_day_end = listQuery.validity_day_end)
      GetGoodsSummaryList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'wms_goods_type,wms_goods_status,wms_outsource_bonded_warehouse'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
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
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      // let { row, column, event } = childProps;
      // this.$refs.menu.openMenu(row, column, event);
      // // this.$refs.table.setCurrentRow(row); // 选中当前行
      // this.activeTableRow = row;
    },
    handleOpenDetail(obj, name) {
      if (+obj[`${name}_status`] === 0) return false
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
      this.$router.push({
        path: 'recordsGoodsList',
        query: {
          obj: obj,
          t: +new Date(),
          parent_t: this.$route.query.t
          // backUrl: 'recordsGoodsSummaryList'
        }
      })
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleAddCloseThat(val) {
      this.dialogVisibleAdd = false
      this.$refs.RecombinationAdd.handleClose()
    },
    changeType(row, name) {
      const returnVal = []
      const statusList = [
        {
          memo: '备案状态',
          style_label: 'cancel',
          value: '1',
          name: '已备案'
        },
        {
          memo: '备案状态',
          style_label: 'wait',
          value: '0',
          name: '未备案'
        }
      ]
      statusList &&
        statusList.forEach(element => {
          if (element.value == row[`${name}_status`] && element.value == '0') {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          } else if (Number(row[`${name}_status`]) >= 1 && element.value == '1') {
            if (row[`${name}_status`] != '1') {
              returnVal.push(element.name + '(' + row[`${name}_status`] + ')')
            } else {
              returnVal.push(element.name)
            }
            returnVal.push(element.style_label)
          }
        })

      return returnVal
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */

    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      this.listQuery.validity_day_begin &&
        (listQuery.validity_day_begin = listQuery.validity_day_begin)
      this.listQuery.validity_day_end &&
        (listQuery.validity_day_end = listQuery.validity_day_end)
      this.csvFlag = true
      ExportWmsGoodsSummary(listQuery).then(res => {
        this.csvFlag = false
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleCheckAllChange(val, e) {
      if (val) {
        this.status_list.forEach(item => {
          if (item.name == e.target.name) {
            item.list = item.checkList.map(element => {
              return element.value
            })
          }
        })
      } else {
        this.status_list.forEach(item => {
          if (item.name == e.target.name) {
            item.list = []
          }
        })
      }
    },
    handleCheckedStatusChange(value, name) {
      this.status_list.forEach(item => {
        if (item.name == name) {
          item.checkAll = value.length === item.checkList.length
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
.check-all {
  margin-right: 30px;
  padding-bottom: 4px;
}
</style>
