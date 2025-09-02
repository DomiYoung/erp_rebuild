<template>
  <div>
    <el-row style="width:66%;">
      <el-col>
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span>基础信息</span>
            <el-button
              style="float: right; padding: 3px 0"
              type="text"
              @click="handleEdit()"
            >编辑</el-button
            >
          </div>
          <div class="info-container">
            <el-form :model="objInfo" label-width="100px" label-position="right">
              <el-row>
                <el-col v-for="item in propList" :span="12" :key="item.prop">
                  <el-form-item
                    v-if="item.prop == 'company_short_name'"
                    :label="item.label"
                    :prop="item.prop"
                  >
                    {{
                      objInfo[item.prop]
                        ? objInfo[item.prop]
                        : objInfo["company_id_name"]
                    }}
                  </el-form-item>
                  <el-form-item
                    v-else-if="item.prop == 'label_list'"
                    :label="item.label"
                    :prop="item.prop"
                  >
                    <tag
                      v-for="v in objInfo[item.prop]"
                      :key="v.id"
                      :style-options="{
                        'border-color': v.label_colour,
                        color: v.label_colour,
                        'background-color': '#fff'
                      }"
                      hit
                    >{{ v.label_name }}</tag
                    >
                  </el-form-item>
                  <el-form-item
                    v-else-if="item.prop == 'location'"
                    :label="item.label"
                    :prop="item.prop"
                  >
                    <span>{{
                      objInfo["province_name"] && objInfo["province_name"]
                    }}</span>
                    <span>{{
                      objInfo["city_name"] && objInfo["city_name"]
                    }}</span>
                    <span>{{
                      objInfo["district_name"] && objInfo["district_name"]
                    }}</span>
                  </el-form-item>
                  <!-- todo暂时功能，开发红人合同之后去掉 -->
                  <el-form-item v-else-if="item.prop == 'is_inside'" :label="item.label" :prop="item.prop">
                    <el-switch
                      v-trim
                      v-model="objInfo[item.prop]"
                      :active-value="1"
                      :inactive-value="0"
                      active-color="#13ce66"
                      active-text="是"
                      inactive-text="否"
                      @change="handleIsInsideChange"/>
                  </el-form-item>
                  <el-form-item v-else-if="item.prop == 'is_hr_account'" :label="item.label" :prop="item.prop">
                    <el-switch
                      v-trim
                      v-model="objInfo[item.prop]"
                      :active-value="'Y'"
                      :inactive-value="'N'"
                      active-color="#13ce66"
                      active-text="是"
                      inactive-text="否"
                      @change="handleIsHrAccountChange"/>
                  </el-form-item>
                  <el-form-item v-else-if="item.prop == 'phone'" :label="item.label" :prop="item.prop">
                    <span>{{
                      objInfo[item.prop] &&
                        objInfo[item.prop].replace(
                          /(\w{3})\w*(\w{4})/,
                          "$1***********$2"
                        )
                    }}</span>
                  </el-form-item>
                  <el-form-item v-else :label="item.label" :prop="item.prop">
                    {{ objInfo[item.prop] }}
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-row style="width:66%">
      <el-col>
        <el-card class="box-card mg_10_0" shadow="never">
          <div slot="header" class="clearfix">
            <span>个人收款信息</span>
            <div class="fr">
              <el-button type="text" style="padding:3px 0" @click="handlePersonalCollection({}, 0)">添加</el-button>
            </div>
          </div>
          <CommonTable
            :list="list"
            :list-query="listQuery"
            :total="total"
            :field-conf="fieldConf"
            :list-loading="listLoading"
            height="15vh"
            @refresh="getList"
          >
            <template slot="id_code" slot-scope="slotProps">
              <span>{{
                slotProps.row.id_code &&
                  slotProps.row.id_code.replace(
                    /(\w{3})\w*(\w{3})/,
                    "$1************$2"
                  )
              }}</span>
            </template>
            <template slot="tel" slot-scope="slotProps">
              <span>{{
                slotProps.row.tel &&
                  slotProps.row.tel.replace(
                    /(\w{3})\w*(\w{4})/,
                    "$1***********$2"
                  )
              }}</span>
            </template>
            <template slot="operate" slot-scope="slotProps">
              <el-button
                type="text"
                size="mini"
                @click="handlePersonalCollection(slotProps.row, 1)"
              >编辑</el-button
              >
              <el-button
                type="text"
                size="mini"
                @click="handleDeletePersonalCollection(slotProps.row)"
              >删除</el-button
              >
            </template>
            <template slot="is_default" slot-scope="slotProps">
              <el-button
                v-if="!slotProps.row.is_default"
                type="text"
                size="mini"
                @click="handleDefault(slotProps.row)"
              >设为默认</el-button
              >
              <span v-else>默认方式</span>
            </template>
          </CommonTable>
        </el-card>
        <el-card class="box-card" shadow="never">
          <div slot="header" class="flex_between_center">
            <div>广告公司合作信息</div>
            <div> <el-select v-trim v-model="bizCustomerId" clearable filterable placeholder="供应商简称" class="w100" @change="bizCustomerIdListChange">
              <el-option v-for="item in bizCustomerIdList" :key="item.strValue" :label="item.strKey" :value="item.strValue" />
            </el-select></div>
          </div>
          <el-form :model="objInfo" class="info-container" label-width="100px" label-position="right">
            <el-row>
              <el-col :span="8">
                <el-form-item label="本月合作金额">
                  <span>{{ number_format(month_cost) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="本年合作金额">
                  <span>{{ number_format(year_cost) }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="8">
                <el-form-item label="本月结算金额">
                  <span>{{ number_format(month_settlement) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="本年结算金额">
                  <span>{{ number_format(year_settlement) }}</span>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
        <el-card class="box-card mg_10_0" shadow="never">
          <div slot="header" class="flex_between_center">
            <div>结算配置</div>
            <div><el-button type="text" style="padding:3px 0" @click="handleSetHrSettlementConfig">编辑</el-button></div>
          </div>
          <el-form :model="hrSettlementConfig" class="info-container" label-width="100px" label-position="right">
            <el-row>
              <el-col :span="12">
                <el-form-item label="税金是费用项">
                  <span>{{ hrSettlementConfig.isTaxAmountExpend===0?'否':'是' }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="税点">
                  <span>{{ number_format(hrSettlementConfig.taxRate) }}%</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="商务">
                  <span>{{ hrSettlementConfig.directorName }}</span>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
    <!-- 编辑红人信息 -->
    <SetUpInternetCelebrity
      ref="SetUpInternetCelebrity"
      :title="title"
      :title-name="titleName"
      :row-data="objInfo"
      @handleSuccess="handleSuccess"
    />
    <!-- 个人收款信息 -->
    <PersonalCollectionInfo
      ref="PersonalCollectionInfo"
      :celebrity-id="listQuery.celebrity_id"
    />
    <!-- 变更收款人 -->
    <ChangePayee ref="ChangePayee"/>
    <!-- 结算配置 -->
    <HrSettlementConfig ref="HrSettlementConfig" @saveCallBack="getHRSettlementConfig"/>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import SetUpInternetCelebrity from '../../components/SetUpInternetCelebrity'
import PersonalCollectionInfo from './PersonalCollectionInfo'
import ChangePayee from './ChangePayee'
import HrSettlementConfig from './HrSettlementConfig'
import { GetBaseData } from '@/api/common'
import {
  EexcuteDataSource
} from '@/api/system'
import {
  GetCelebrityReceivablesList,
  DeleteCelebrityReceivables,
  SetDefaultReceivables,
  SetIsInside,
  SetIsAccount,
  GetHrSettlementConfig,
  GetCelebrityLibraryInfo
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import { number_format } from '@/utils/index'

export default {
  name: 'InternetCelebrityInfo',
  components: {
    CommonTable,
    SetUpInternetCelebrity,
    PersonalCollectionInfo,
    ChangePayee,
    HrSettlementConfig
  },
  props: {
    objInfo: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        id: null,
        celebrity_id: null
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      hrSettlementConfig: {},
      title: 1,
      titleName: '编辑红人',
      bizCustomerId: '',
      bizCustomerIdList: [],
      propList: [
        {
          label: '红人昵称',
          prop: 'nick_name'
        },
        {
          label: '红人系统编号',
          prop: 'id'
        },
        {
          label: '红人标签',
          prop: 'label_list'
        },
        {
          label: '签约公司',
          prop: 'company_short_name'
        },
        {
          label: '性别',
          prop: 'sex_name'
        },
        {
          label: '年龄',
          prop: 'age'
        },
        {
          label: '微信号',
          prop: 'wx'
        },
        {
          label: '电子邮箱',
          prop: 'email'
        },
        {
          label: '所在城市',
          prop: 'location'
        },
        {
          label: '财务邮箱',
          prop: 'financial_email'
        },
        {
          label: '联系电话',
          prop: 'phone'
        },
        {
          label: '学历',
          prop: 'education'
        },
        {
          label: '联系地址',
          prop: 'address'
        },
        {
          label: '毕业院校',
          prop: 'college'
        },
        {
          label: '专业',
          prop: 'major'
        },
        {
          label: '职业',
          prop: 'job'
        },
        {
          label: '是否内部',
          prop: 'is_inside'
        },
        {
          label: '是否参与结算',
          prop: 'is_hr_account'
        },
        {
          label: '创建人',
          prop: 'create_user_name'
        },
        {
          label: '创建时间',
          prop: 'create_time_yyyymmdd'
        }
        // {
        //   label: '合同号',
        //   prop: 'contract_no'
        // }
      ],
      month_cost: '',
      year_cost: '',
      month_settlement: '',
      year_settlement: ''
    }
  },
  watch: {
    objInfo: {
      handler(val) {
        if (val.id) {
          this.listQuery.id = val.celebrity_id
          this.listQuery.celebrity_id = val.id
          this.getList()
          this.getHRSettlementConfig()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo() // 合同申请方式
  },
  methods: {
    number_format,
    // 公用请求
    /**
       * @description: 获取下拉数据源
       * @return {*}
       */
    getInfo() {
      EexcuteDataSource({ data_source_code: 'CelebrityLibrarySupplierList', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.bizCustomerIdList = response.data.res_content
          this.bizCustomerId = this.bizCustomerIdList[0] && this.bizCustomerIdList[0].strValue
          this.bizCustomerIdListChange(this.bizCustomerId)
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },
    // 切换供应商
    bizCustomerIdListChange(val) {
      const params = {
        id: this.$route.query.id,
        BizCustomerId: val
      }
      GetCelebrityLibraryInfo(params).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          const { month_cost, year_cost, month_settlement, year_settlement } = response.data.res_content
          this.month_cost = month_cost
          this.year_cost = year_cost
          this.month_settlement = month_settlement
          this.year_settlement = year_settlement
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 个人收款信息
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetCelebrityReceivablesList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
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
    // 获取结算配置信息
    getHRSettlementConfig() {
      GetHrSettlementConfig({
        hrId: this.listQuery.celebrity_id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.hrSettlementConfig = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSetHrSettlementConfig() {
      const HrSettlementConfig = this.$refs.HrSettlementConfig
      HrSettlementConfig && HrSettlementConfig.handleDiaOpen(this.hrSettlementConfig, this.listQuery.celebrity_id)
    },
    handleEdit() {
      this.title = 1
      this.titleName = '编辑红人'
      this.$refs.SetUpInternetCelebrity.handleDiaOpen()
    },
    handleChangePayee() {
      const ChangePayee = this.$refs.ChangePayee
      ChangePayee && ChangePayee.handleDiaOpen(this.listQuery.celebrity_id)
    },
    handlePersonalCollection(row, type) {
      if (this.$refs.PersonalCollectionInfo) {
        this.$refs.PersonalCollectionInfo.handleDiaOpen(row, type)
      }
    },
    // 删除个人收款信息
    handleDeletePersonalCollection(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteCelebrityReceivables(row).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '已删除'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 设为默认
    handleDefault(row) {
      SetDefaultReceivables({
        id: row.id,
        celebrity_id: row.celebrity_id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 是否内部红人
    handleIsInsideChange(val) {
      SetIsInside({ celebrity_id: this.listQuery.celebrity_id, is_inside: val }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 是否参与结算
    handleIsHrAccountChange(val) {
      SetIsAccount({ celebrity_id: this.listQuery.celebrity_id, is_hr_account: val }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleSuccess(val) {
      if (val) {
        this.$emit('refresh')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.info-container {
  height: 38h;
  overflow: hidden;
  overflow-y: auto;
  /deep/ {
    .el-card__body{
      padding: 10px;
    }
    .el-form-item__label {
      color: #7f7f7f;
    }
    .el-form-item--mini .el-form-item__label,
    .el-form-item--mini .el-form-item__content {
      line-height: 28px !important;
    }
    .el-form-item--mini.el-form-item {
      margin-bottom: 8px;
    }
  }
}
</style>
