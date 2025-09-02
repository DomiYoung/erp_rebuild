<template>
  <div class="supplier">
    <div class="flex_between_center">
      <el-select
        v-trim
        v-model="logisticsId"
        :disabled="disabled"
        :remote-method="remoteMethodCust"
        :loading="loadingCust"
        class="flex_grow"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择供应商"
        @change="handleChangeLogist">
        <el-option v-for="item in logistics_company_custList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_id"/>
      </el-select>
      <el-button :disabled="disabled" icon="el-icon-more" style="padding: 7px 5px;" @click="handleSupplierOpen"/>
    </div>

    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择供应商">
      <div class="filter-container chooseMain">
        <el-select v-trim v-model="listQuery.enterprises_type" clearable filterable placeholder="请选择境内/外" style="width: 200px;" class="filter-item" @change="handleFilter">
          <el-option v-for="item in enterprisesList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.provider_name" placeholder="输入名称/联系人/手机" prefix-icon="el-icon-search" clearable filterable style="width: 200px;" class="filter-item" />
        <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="2"
        :data="list"
        :height="400"
        class="supplierTable"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;margin-top:10px;"
        header-cell-class-name="headerstyle"
        @row-click="handleRowClick"
        @current-change="handleSelectionChange">
        <el-table-column label="选择" width="70" align="center">
          <template slot-scope="scope">
            <el-radio v-trim v-model="checked" :label="scope.row.provider_id"/>
          </template>
        </el-table-column>
        <el-table-column label="供应商名称" prop="name" min-width="200" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="供应商简称" prop="provider_name" width="200" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="境内/外" prop="enterprises_type" width="108" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.enterprises_type === '0'">境内</el-tag>
            <el-tag v-if="scope.row.enterprises_type === '1'">境外</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="联系人" prop="contact" width="120" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.contact }}</span>
          </template>
        </el-table-column>
        <el-table-column label="地址" prop="address" width="200" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.address }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      <el-row style="margin-top:10px;">
        <el-checkbox v-trim v-model="lazyMode" @change="handleCookie">懒人模式（点击选项后直接关闭窗口）</el-checkbox>
      </el-row>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSure">确 定</el-button>
      </span>

    </el-dialog>
  </div>
</template>
<script>
import Cookies from 'js-cookie'
import {
  GetLogisticsCompanyByCondition, // 列表接口
  GetRecentLogisticsCompany,
  GetProviderListByCondition // 根据关键字选择
} from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'SupplierTemplate',
  components: { Pagination },
  props: {
    logisticsIdProp: {
      type: [String, Number]
    },
    tenDataFlag: {
      type: Boolean,
      default: true // 是否默认10条数据
    },
    ladingFee: {
      type: String,
      default: '0' // 传入费用单类型
    }, // 传入费用单类型
    disabled: {
      type: Boolean,
      default: false // 是否禁用
    },
    flag: {
      type: Number,
      default: 1
    },
    distinguish: {
      type: Number,
      default: 1 // 区分费用单还是采购单 1代表费用单，2代表采购单
    },
    logisticsNameProp: {
      type: [String]
    }
  },
  data() {
    return {
      logistics_company_custList: [], // 供应商options
      loadingCust: false, // 供应商loading
      listLoading: false, // 列表的loading
      checked: null, // 单选
      logisticsId: this.logisticsIdProp,
      currentSelectItem: {}, // 当前选中的值
      dialogVisible: false,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      list: [],
      enterprisesList: [
        {
          label: '境内',
          value: '0'
        },
        {
          label: '境外',
          value: '1'
        }
      ],
      lazyMode: false // 懒人模式
    }
  },
  watch: {
    logisticsId: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:logisticsIdProp', newVal)
        })
      }
    },
    // 费用类型
    ladingFee: {
      handler(newVal, oldVal) {
        if (!this.logisticsIdProp) {
          if (this.tenDataFlag) {
            this.handleLogCust()
          }
        }
      }
    },
    // 当前由编辑和查看回显的值
    logisticsIdProp: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.logisticsId = newVal
          GetLogisticsCompanyByCondition({
            provider_id: newVal
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.logistics_company_custList = res.data.res_content.data_list
              this.logistics_company_custList.forEach(element => {
                if (element.provider_id == this.logisticsIdProp) {
                  this.$emit(
                    'update:logisticsNameProp',
                    this.logistics_company_custList[0].provider_name
                  )
                  this.$emit(
                    'update:logisticsNoProp',
                    this.logistics_company_custList[0].provider_no
                  )
                  this.$emit('handleChangeLogisticsId', newVal)
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          this.logisticsId = newVal
          this.$emit('update:logisticsNameProp', '')
          this.$emit('update:logisticsNoProp', '')
          this.logistics_company_custList = []
          if (this.tenDataFlag) {
            this.handleLogCust()
          }
        }
      },
      immediate: true
    }
  },
  mounted() {
    // 获取cookie的值，是否懒人模式
    this.lazyMode = Cookies.get('lazyModeCookie') == 1
    // this.getList();
    if (this.flag === 1 && this.tenDataFlag) {
      this.handleLogCust()
    }
  },
  methods: {
    // cookie的变更
    handleCookie() {
      if (this.lazyMode) {
        Cookies.set('lazyModeCookie', 1)
      } else {
        Cookies.set('lazyModeCookie', 0)
      }
    },
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.distinguish === 1) {
        listQuery.is_forwarder = 1
      } else {
        listQuery.is_purchase = 1
      }
      GetLogisticsCompanyByCondition(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打开供应商的弹框
    handleSupplierOpen() {
      this.dialogVisible = true
      this.getList()
      // 赋值checked
      this.$nextTick(() => {
        this.checked = this.logisticsId
      })
    },
    // 获取默认供应商的下拉值
    handleLogCust() {
      GetRecentLogisticsCompany({
        lading_fee_type: this.ladingFee
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.logistics_company_custList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 供应商的远程搜索
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query
        }
        if (this.distinguish === 1) {
          params.is_forwarder = 1
        } else {
          params.is_purchase = 1
        }
        GetLogisticsCompanyByCondition(params).then(res => {
          if (res.data.res_status_code == 0) {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        if (this.tenDataFlag) {
          this.handleLogCust() // 默认10条数据
        }
      }
    },
    // 选择供应商
    handleChangeLogist() {},
    // 行点击
    handleRowClick(row) {
      this.checked = row.provider_id
      // 如果勾选懒人模式直接选择后消失弹框
      if (this.lazyMode) {
        this.logisticsId = this.checked
        this.logistics_company_custList = [this.currentSelectItem]
        this.dialogVisible = false
      }
    },
    // 确定
    handleSure() {
      if (!this.checked) {
        return this.$message({
          type: 'error',
          message: '请选择一个供应商'
        })
      }
      this.logisticsId = this.checked
      this.logistics_company_custList = [this.currentSelectItem]
      this.dialogVisible = false
    },
    handleSelectionChange(row) {
      // 如果使用单选框,这里可以把当前选中的这一项先保存起来
      this.currentSelectItem = row
    }
  }
}
</script>

<style scoped>
.supplierTable >>> .el-radio__label {
  display: none;
}
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
