<template>
  <div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="0"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%"
      max-height="200"
      header-cell-class-name="headerstyle"
    >
      <el-table-column label="操作" width="70" align="center">
        <template slot-scope="scope">
          <el-button v-if="!(scope.row.id === '')" type="text" style="color: #f56c6c" @click="deleteContract(scope.$index, scope.row)">删除</el-button>

          <!-- v-if="scope.row.id && account_no == 'NA'" -->
          <!-- <span v-if="scope.row.renew === 1 && account_no !== 'NA'" style="color: #71a9b2" @click="handleNoRenewal(scope.$index, scope.row)">不续签</span> -->
        </template>
      </el-table-column>
      <el-table-column label="合同编号" width="140" prop="contract_no" align="left">
        <template slot-scope="scope">
          <ContractFile v-if="scope.row.id" :contract-no="scope.row.contract_no" :can-edit="false" />
          <el-input v-if="!scope.row.id" v-trim v-model="scope.row.contract_no" placeholder="请输入合同号" clearable type="text" @change="chooseContract_no"/>
        </template>
      </el-table-column>
      <el-table-column label="合同名称" prop="esign_name" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">{{ scope.row.esign_name }}</span>
          <el-select
            v-if="!scope.row.id"
            v-trim v-model="scope.row.esign_name"
            :remote-method="remoteMethod"
            :loading="loading"
            filterable
            remote
            reserve-keyword
            placeholder="请输入合同名称"
            @change="chooseEsign_name"
          >
            <el-option
              v-for="item in options"
              :key="item.id"
              :label="
                '【' + item.status_name + '】' + item.esign_name + '【' + parseTime(item.start_sign_time, '{y}-{m}-{d}') + '至' + parseTime(item.expire_time, '{y}-{m}-{d}') + '】'
              "
              :value="item.esign_name"
              :disabled="!(item.status === 5 || item.status === 8)"
            />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="标签" width="100" prop="tag" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.contract_tag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主合同" width="140" prop="master_contract_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.master_contract_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同状态" width="160" prop="status_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.status_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="签署方" prop="signatory" align="left">
        <template slot-scope="scope">
          <div v-if="scope.row.signatory">
            <p v-for="(item, index) in scope.row.signatory.split('_')" :key="index" class="mg_0">{{ role[index] }}: {{ item }}</p>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" width="90" prop="contract_amout" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.contract_amout && amountFormat(scope.row.contract_amout ) }}</span>
        </template>
      </el-table-column>
      <!-- 产品告诉我在这里默认显示全部合同 -->
      <!-- :filtered-value ="[0]" -->
      <!-- :filters="[{ text: '显示有效期合同', value: 0, }]"
      :filter-multiple = "false"
      :filter-method="filterTag" -->
      <el-table-column
        label="合同有效期"
        prop="start_sign_time"
        width="140"
        align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">
            {{ parseTime(scope.row.start_sign_time, '{y}-{m}-{d}') }} 至 {{ parseTime(scope.row.expire_time, '{y}-{m}-{d}') }}
          </span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="合同类型" width="110" prop="country_type" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.id"> -->
      <!-- status !== '00' -->
      <!--  -->
      <!-- <div v-if="account_no !== 'NA'">
              <div v-if="!isCanEdit">
                <el-tag v-if="scope.row.country_type == 1">境内</el-tag>
                <el-tag v-if="scope.row.country_type == 2" type="success">境外</el-tag>
                <el-tag v-if="scope.row.country_type == 3" type="warning">补充协议</el-tag>
              </div>
              <div v-if="isCanEdit">
                <el-select v-trim v-model="scope.row.country_type" style="width: 100%" clearable filterable placeholder="合同类型">
                  <el-option v-for="item in typeContract" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </div>
            </div>
            <div v-else>
              <el-select v-trim v-model="scope.row.country_type" style="width: 100%" clearable filterable placeholder="合同类型">
                <el-option v-for="item in typeContract" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </div>
          </div>
        </template>
      </el-table-column> -->
      <el-table-column label="创建人" width="100" prop="create_user_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
          <br />
          <span>{{ parseTime(scope.row.create_time, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="银行账号" prop="create_user_name" align="center">
        <template slot-scope="scope">
          <p v-for="(item,index) in scope.row.pay_account_list" :key="index" style="margin: 4px;">
            <span>{{ item.account_name }}</span> <span>{{ item.account_no }}</span> <span v-if="item.is_relation_name">({{ item.is_relation_name }})</span>
          </p>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
import {
  GetContractListByNo, // 获取详情接口
  SetContractAccountLinkById // 不续签
} from '@/api/account'
import {
  CheckDeleteRelationContract // 删除合同关联关系校验
} from '@/api/distributions/addSellerListNew.js'

import waves from '@/directive/waves' // Waves directive
import checkPermission from '@/utils/permission' // 权限判断函数
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import ContractFile from '@/components/ContractFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ChooseContactList',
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
      default: 300
    },
    // 合同表格list
    list: {
      type: [Array],
      default: () => []
    },
    // status: {
    //   type: String
    // },
    account_no: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      contractIds: '',
      listLoading: false,
      role: ['甲方', '乙方', '丙方', '丁方'],
      loading: true,
      options: [],
      // labelTitle: '合同有效期(未过期)',
      typeContract: [
        {
          name: '境内',
          value: 1
        },
        {
          name: '境外',
          value: 2
        },
        {
          name: '补充协议',
          value: 3
        }
      ]
    }
  },
  watch: {
    isCanEdit(newValue, oldValue) {
      if (newValue) {
        this.list.push({
          id: '',
          contract_no: '',
          esign_name: '',
          contract_module_type: 1,
          country_type: ''
        })
      } else {
        this.list.pop()
      }
    }
  },
  created() {
    // 获取信息
  },
  mounted() {
    this.updateContractNo()
  },
  methods: {

    filterTag(value, row) {
      if (value === 0) {
        return row.is_overdue === value
      }
    },
    //  搜索合同号
    chooseContract_no(i) {
      if (i) {
        GetContractListByNo({
          contract_no: i,
          page_size: 50,
          contract_module_type: 1,
          page_no: 1
        }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code === '0') {
            if (response.data.res_content.data_list.length > 0) {
              if (this.contractIds.indexOf(response.data.res_content.data_list[0].id) > -1) {
                this.$set(this.list[this.list.length - 1], 'contract_no', '')
                this.$message({
                  type: 'error',
                  message: '当前合同号已关联客户，不可重复添加！'
                })
              } else {
                this.$set(this.list, this.list.length - 1, response.data.res_content.data_list[0])
                this.list.push({
                  id: '',
                  contract_module_type: 1,
                  is_overdue: 0,
                  contract_no: '',
                  esign_name: '',
                  country_type: ''
                })
                this.updateContractNo()
              }
            } else {
              this.$message({
                type: 'error',
                message: '未找到该合同，请查看关联合同号说明'
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    //  模糊 搜索合同名称
    remoteMethod(i) {
      if (i !== '') {
        this.loading = true
        GetContractListByNo({
          esign_name: i,
          contract_module_type: 1,
          page_size: 50,
          page_no: 1
        }).then(response => {
          this.loading = false
          if (response.data.res_status_code === '0') {
            this.options = response.data.res_content.data_list
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.loading = false
        this.options = []
      }
    },
    chooseEsign_name(i) {
      this.options.forEach((element, index) => {
        if (element.esign_name === i) {
          if (this.contractIds.indexOf(element.id) > -1) {
            this.$set(this.list[this.list.length - 1], 'esign_name', '')
            this.$message({
              type: 'error',
              message: '当前合同号已关联客户，不可重复添加！'
            })
          } else {
            if (element.country_type === 0) {
              element.country_type = ''
            }
            this.$set(this.list, this.list.length - 1, element)
            this.list.push({
              id: '',
              contract_no: '',
              esign_name: '',
              contract_module_type: 1,
              country_type: '',
              is_overdue: 0
            })
            this.updateContractNo()
          }
        }
      })
    },
    // 删除
    deleteContract(i, item) {
      // this.list.splice(i, 1)
      CheckDeleteRelationContract({
        contract_no: item.contract_no,
        fx_seller_id: this.$route.query.id ? this.$route.query.id : null
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content, res_message } = res.data
          if (res_content) {
            if (item.contract_tag === 'daidakuan') {
              this.list.splice(i, 1)
              this.updateContractNo()
            } else {
              const master_contract_no = item.master_contract_no
              const result = this.list.filter(item => (
                item.master_contract_no != master_contract_no
              ))
              this.$emit('update:list', result)
              this.updateContractNo(result)
            }
          } else {
            this.$message({
              type: 'success',
              message: res_message || '该数据不允许删除'
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 不续签
    handleNoRenewal(i, item) {
      SetContractAccountLinkById({
        id: item.link_id
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.$set(item, 'renew', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    updateContractNo(data) {
      const nos = []
      if (data) {
        if (data.length > 0) {
          data.forEach(element => {
            if (element.id) {
              nos.push(element.id)
            }
          })
        }
      } else {
        this.list.forEach(element => {
          if (element.id) {
            nos.push(element.id)
          }
        })
      }

      this.contractIds = nos.join(',')
    },
    parseTime,
    amountFormat,
    checkPermission
  }
}
</script>

