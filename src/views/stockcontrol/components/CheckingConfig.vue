<template>
  <div>
    <el-divider v-if="isShowTitle" content-position="left">
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddCheckingConfig">新增对账配置</el-button>
    </el-divider>
    <el-table
      v-loading="listLoading"
      v-if="baseInfo.provider_set_checking_status"
      ref="table"
      :key="0"
      :data="checking_config_list"
      :height="200"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle">
      <el-table-column v-if="isCanEdit" label="操作" width="90" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.status =='2' || scope.row.status == '0' ">
            <el-button type="text" @click="editConfig(scope.row)">修改</el-button>
            <el-button type="text" @click="invalidConfig(scope.$index,scope.row)">{{ scope.row.id?"作废":"删除" }}</el-button>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="status" align="center" width="70">
        <template slot-scope="scope">
          <tag :scene="changeType(scope.row,baseInfo.provider_set_checking_status,'status',['name','style_label'])[1] ">{{ changeType(scope.row,baseInfo.provider_set_checking_status,'status',['name','style_label'])[0] }}</tag>
        </template>
      </el-table-column>
      <el-table-column label="立账方式" prop="set_account_way" align="left" width="80">
        <template slot-scope="scope">
          <span >{{ changeType(scope.row,baseInfo.provider_set_account_way,'set_account_way')[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column label="立账基准" prop="dimension" align="left" width="80">
        <template slot-scope="scope">
          <span >{{ changeType(scope.row,baseInfo.provider_settle_dim,'dimension')[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column label="立账截至日" prop="set_account_days" align="left" width="90">
        <template slot-scope="scope">
          <span>{{ changeType(scope.row,baseInfo.provider_set_checking_up_way,'set_account_config')[0] }}</span>
          <span>{{ scope.row.set_account_days? scope.row.set_account_days==0?"月底":scope.row.set_account_days+'日':"空" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="立账生成日" prop="set_account_produce_days" align="left" width="90">
        <template slot-scope="scope">
          <span>{{ changeType(scope.row,baseInfo.provider_set_maker_way,'set_account_produce_config')[0] }}</span>
          <span>{{ scope.row.set_account_produce_days? scope.row.set_account_produce_days==0?"月底":scope.row.set_account_produce_days+'日':"空" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开启自动采购对账" prop="checking_status" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.checking_status==1?"是":"否" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账单付款方式" prop="comparison_type_way" align="left" width="100">
        <template slot-scope="scope">
          <span >{{ changeType(scope.row,baseInfo.provider_set_payment_way,'comparison_type_way')[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账单付款日" prop="comparison_waydays" align="left" width="90">
        <template slot-scope="scope">
          <span v-if="scope.row.comparison_type_way==='1'">
            <span>{{ changeType(scope.row,baseInfo.provider_set_payment_day_way,'comparison_day_way')[0] }}</span>
            <span>{{ scope.row.comparison_waydays? scope.row.comparison_waydays==0?"月底":scope.row.comparison_waydays+'日':"空" }}</span>
          </span>
          <span v-else>{{ scope.row.comparison_check_day==0?'当天':scope.row.comparison_check_day+'日后' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="限制账单付款时间" prop="pay_astrict_time" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_astrict_time==1?"是":"否" }}</span>
        </template>
      </el-table-column>
      <el-table-column label="添加人" prop="create_user_name" align="left" width="70" />
      <el-table-column label="添加时间" prop="create_time_yyyymmdd" align="left" />
    </el-table>
    <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" :title="type==1?'新增对账配置':'修改对账配置'" width="1200px">
      <el-form ref="diaLogForm" :rules="rules" :model="dialogFormdata" label-position="right" label-width="110px">
        <el-row>
          <el-col :span="9" >
            <el-form-item label="立账方式" prop="set_account_way">
              <el-select v-trim v-model="dialogFormdata.set_account_way" clearable filterable placeholder="请选择" class="filter-item wth_percent_40" >
                <el-option v-for="item in baseInfo.provider_set_account_way" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9" >
            <el-form-item label="立账基准" prop="dimension">
              <el-select v-trim v-model="dialogFormdata.dimension" clearable filterable placeholder="请选择" class="filter-item wth_percent_40" >
                <el-option v-for="item in baseInfo.provider_settle_dim" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" class="label_wth_10">
            <el-form-item label=" " prop="checking_status">
              <el-checkbox v-trim v-model="dialogFormdata.checking_status" :true-label="1" :false-label="0">开启自动采购对账</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9" >
            <el-form-item label="立账截至日" prop="set_account_config">
              <el-select v-trim v-model="dialogFormdata.set_account_config" clearable filterable class="filter-item wth_percent_30" >
                <el-option v-for="item in baseInfo.provider_set_checking_up_way" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input-number :controls="false" :precision="0" :min="0" :max="28" v-trim v-model="dialogFormdata.set_account_days" class="wth_30 inputNum" clearable filterable />
              <span>日（不填则最后一天）</span>
            </el-form-item>
          </el-col>
          <el-col :span="9" >
            <el-form-item label="立账生成日" prop="set_account_produce_config">
              <el-select v-trim v-model="dialogFormdata.set_account_produce_config" clearable filterable disabled class="filter-item wth_percent_30" >
                <el-option v-for="item in baseInfo.provider_set_maker_way" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input-number :controls="false" :precision="0" :min="0" :max="28" v-trim v-model="dialogFormdata.set_account_produce_days" class="wth_30 inputNum" clearable filterable />
              <span>日（不填则每月最后一天）</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9" >
            <el-form-item label="账单付款方式" prop="comparison_type_way">
              <el-select v-trim v-model="dialogFormdata.comparison_type_way" clearable filterable placeholder="请选择" class="filter-item wth_percent_40" @change="handleClearComparison">
                <el-option v-for="item in baseInfo.provider_set_payment_way" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item v-if="dialogFormdata.comparison_type_way==='2'" label="账单创建后" prop="comparison_check_day">
              <el-input-number :controls="false" :precision="0" :min="0" :max="999" v-trim v-model="dialogFormdata.comparison_check_day" class="wth_30 inline_block inputNum" clearable filterable />
              <span>日（允许提前5天发起付款申请）</span>
            </el-form-item>
            <el-form-item v-else label="账单付款日" prop="comparison_day_way">
              <el-select v-trim v-model="dialogFormdata.comparison_day_way" clearable filterable placeholder="请选择" class="filter-item inline_block wth_percent_30" >
                <el-option v-for="item in baseInfo.provider_set_payment_day_way" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input-number :controls="false" :precision="0" :min="0" :max="28" v-trim v-model="dialogFormdata.comparison_waydays" class="wth_30 inline_block inputNum" clearable filterable />
              <span>日（允许提前5天发起付款）</span>
            </el-form-item>
          </el-col>
          <el-col :span="6" class="label_wth_10">
            <el-form-item label=" " prop="pay_astrict_time">
              <el-checkbox v-trim v-model="dialogFormdata.pay_astrict_time" :true-label="1" :false-label="0">是否限制账单付款时间</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisable = false">取消</el-button>
        <el-button :loading="dialogLoading" type="primary" @click="handleSaveConfig()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>

import waves from '@/directive/waves' // Waves directive
import { amountFormat, changeType } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import ContractFile from '@/components/ContractFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { GetBaseData } from '@/api/common'
export default {
  name: 'CheckingConfig',
  components: { Pagination, UploadFile, ContractFile },
  directives: { waves },
  props: {
    // 是否显示title
    isShowTitle: {
      type: Boolean,
      default: true
    },
    // 是否可以编辑
    isCanEdit: {
      type: Boolean,
      default: true
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    checking_config: {
      type: Array,
      default: () => ([])
    }
  },
  data() {
    return {
      checking_config_list: this.checking_config || [],
      deleteList: [],
      listLoading: false,
      list: [],
      loading: true,
      type: 1, // 1新增 2编辑
      baseInfo: {},
      dialogFormdata: {},
      dialogVisable: false,
      dialogLoading: false,
      rules: {
        set_account_way: [
          { required: true, message: '请选择立账方式', trigger: 'change' }
        ],
        dimension: [
          { required: true, message: '请选择立账基准', trigger: 'change' }
        ],
        set_account_config: [
          { required: true, message: '请选择立账截至日', trigger: 'change' }
        ],
        set_account_produce_config: [
          { required: true, message: '请选择立账生成日', trigger: 'change' }
        ],
        comparison_type_way: [
          { required: true, message: '请选择账单付款方式', trigger: 'change' }
        ],
        comparison_day_way: [
          { required: true, message: '请选择账单付款日', trigger: 'change' }
        ],
        comparison_check_day: [
          { required: true, message: '请选择账单创建日', trigger: ['change', 'blur'] }
        ],
        comparison_waydays: [
          { required: true, message: ' ', trigger: 'change' }
        ]
      }
    }
  },
  watch: {
    checking_config: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          this.$set(this, 'checking_config_list', newValue)
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {},
  methods: {
    amountFormat,
    changeType,
    initial() {
      this.getInfo()
      this.$set(this, 'deleteList', [])
      this.updateCheckingConfig()
      this.$nextTick(() => {
        this.$refs.table && this.$refs.table.doLayout()
      })
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'provider_set_checking_status,provider_set_account_way,provider_settle_dim,provider_set_checking_up_way,provider_set_maker_way,provider_set_payment_way,provider_set_payment_day_way'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          this.baseInfo.provider_settle_dim = this.baseInfo.provider_settle_dim.filter(element => element.action_flag === '1')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 新增
    handleAddCheckingConfig() {
      this.type = 1
      this.dialogFormdata = {
        checking_status: 0,
        pay_astrict_time: 0,
        set_account_way: '2', // 立账方式
        dimension: '3', // 立账基准
        set_account_config: '2', // 立账截至日
        set_account_produce_config: '1', // 立账生成日默认本月，并禁用
        comparison_type_way: '1', // 账单付款方式
        comparison_day_way: '1', // 账单付款日
        status: 2 // 状态默认正常
      }
      this.$nextTick(() => {
        this.dialogVisable = true
        this.$refs['diaLogForm'] && this.$refs['diaLogForm'].clearValidate()
      })
    },
    // 确定添加对账配置
    handleSaveConfig() {
      this.$refs['diaLogForm'].validate(valid => {
        if (valid) {
          const list = []
          let newList = []
          if (this.type == 2) {
            this.checking_config_list.forEach((element, index) => {
              if (element.$index === this.dialogFormdata.$index) {
                this.checking_config_list[index] = this.dialogFormdata
              }
            })
          } else {
            list.push(this.dialogFormdata)
          }
          newList = [...this.checking_config_list, ...list]
          this.checking_config_list = [...newList]
          this.updateCheckingConfig()
          this.dialogVisable = false
        }
      })
    },
    // 修改
    editConfig(row) {
      this.type = 2
      this.$set(this, 'dialogFormdata', JSON.parse(JSON.stringify(row)))
      this.$nextTick(() => {
        this.dialogVisable = true
        this.$refs['diaLogForm'] && this.$refs['diaLogForm'].clearValidate()
      })
    },
    // 删除行对账配置
    invalidConfig(i, row) {
      this.$confirm(`确认${row.id ? '作废' : '删除'}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          if (row.id) {
            this.$set(row, 'status', 5)
          } else {
            this.checking_config_list.splice(i, 1)
          }
          this.updateDelCheckingConfig(row.id)
          this.updateCheckingConfig()
        })
        .catch(() => {
        })
    },
    // 付款方式变化，清空账单付款日和账单创建日
    handleClearComparison() {
      this.$set(this.dialogFormdata, 'comparison_day_way', '1')
      this.$set(this.dialogFormdata, 'comparison_waydays', undefined)
      this.$set(this.dialogFormdata, 'comparison_check_day', undefined)
      this.$refs['diaLogForm'].validateField('comparison_check_day')
    },
    // 更新对账配置列表
    updateCheckingConfig() {
      // 添加唯一标识
      this.checking_config_list && this.checking_config_list.forEach((Element, index) => {
        Element.$index = index
      })
      this.$emit('update:checking_config', this.checking_config_list)
    },
    // 更新删除的对账配置列表(有id的列表)
    updateDelCheckingConfig(Id) {
      if (Id) {
        this.deleteList.push(Id)
        this.$emit('update:deleted_checking_list', this.deleteList)
      }
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/.label_wth_10{
  .el-form-item__label {
    width: 10px !important;
  }
  .el-form-item__content {
    margin-left: 10px !important;
  }
}
.wth_30{
  width: 30px;
}
.wth_percent_30{
  width: 30%;
}
.wth_percent_40{
  width: 40%;
}
/deep/.el-input-number.is-without-controls .el-input__inner{
  padding-left: 5px !important;
  padding-right: 5px !important;
}
</style>
