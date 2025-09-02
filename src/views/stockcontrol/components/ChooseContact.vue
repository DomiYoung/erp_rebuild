<template>
  <div>
    <el-divider v-if="isShowTitle" content-position="left">关联合同号</el-divider>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="0"
      :data="list"
      :height="200"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle">
      <el-table-column v-if="isCanEdit" label="操作" width="70" align="left">
        <template slot-scope="scope">
          <el-button v-if="scope.row.id" :disabled="isCanEdit?false:true" type="text" @click="deleteContract(scope.$index,scope.row)">删除</el-button>
        </template>
      </el-table-column>
      <el-table-column label="合同编号" width="140" prop="contract_no" align="left">
        <template slot-scope="scope">
          <ContractFile v-if="scope.row.id" :contract-no="scope.row.contract_no" :can-edit="false" />
          <el-input v-trim v-if="!scope.row.id" v-model="scope.row.contract_no" placeholder="请输入合同号" type="text" @change="chooseContract_no"/>
        </template>
      </el-table-column>
      <el-table-column label="合同名称" prop="esign_name" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">{{ scope.row.esign_name }}</span>
          <el-select v-trim v-if="!scope.row.id" v-model="scope.row.esign_name" :remote-method="remoteMethod" :loading="loading" filterable remote reserve-keyword placeholder="请输入合同名称" @change="chooseEsign_name">
            <el-option v-for="item in options" :key="item.id" :label="item.esign_name" :value="item.esign_name"/>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="合同状态" width="90" prop="status" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column label="签署方" width="300" prop="signatory" align="left">
        <template slot-scope="scope">
          <div v-if="scope.row.signatory">
            <p v-for="(item,index) in scope.row.signatory.split('_')" :key="index" class="mg_0">
              {{ role[index] }}: {{ item }}
            </p>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" width="90" prop="amount" align="right">
        <template slot-scope="scope">
          <div v-if="scope.row.id">
            <span v-if="scope.row.amount == 0">框架合同</span>
            <span v-else>{{ amountFormat(scope.row.amount) }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同有效期" width="170" prop="start_time" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">{{ parseTime(scope.row.start_time,'{y}-{m}-{d}') }}</span>
          <span v-if="scope.row.id">至</span>
          <span v-if="scope.row.id">{{ parseTime(scope.row.expire_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="100" prop="create_user" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user }}</span><br/>
          <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
import {
  GetContractListByNo // 合同一览列表
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import checkPermission from '@/utils/permission' // 权限判断函数
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import ContractFile from '@/components/ContractFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'ChooseContact',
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
    // 合同id号
    contractIds: {
      type: [String]
    },
    // 合同编号
    contractNos: {
      type: [String]
    },
    // 客户主体
    merchant_name: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      contract_nos: this.contractNos,
      contract_ids: this.contractIds,
      listLoading: false,
      role: ['甲方', '乙方', '丙方', '丁方'],
      listQuery: {
        contract_no: this.contractNos,
        page_size: 9999,
        page_no: 1
      }, // 搜索条件
      list: [],
      loading: true,
      options: [],
      del_contract_ids: []
    }
  },
  watch: {
    contractIds: {
      handler: function(newValue, oldValue) {
        this.$set(this, 'contract_ids', newValue)
      },
      immediate: true
    },
    contractNos: {
      handler: function(newValue, oldValue) {
        this.$set(this, 'list', [])
        // 有合同号时，获取合同列表
        if (newValue) {
          this.$set(this.listQuery, 'contract_no', newValue)
          this.getList()
        } else {
          if (this.isCanEdit) {
            this.$set(this.listQuery, 'contract_no', '')
            this.$set(this, 'contract_ids', '')
            this.list.push({
              id: '',
              contract_no: '',
              esign_name: ''
            })
          }
        }
        this.$emit('update:contractNos', newValue)
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {},
  methods: {
    getList() {
      this.listLoading = true
      GetContractListByNo(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          if (this.isCanEdit) {
            this.list.push({
              id: '',
              contract_no: '',
              esign_name: ''
            })
          }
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
    //  搜索合同号
    chooseContract_no(i) {
      if (i) {
        if (!this.merchant_name) {
          this.$set(this.list[this.list.length - 1], 'contract_no', '')
          return this.$message({
            type: 'error',
            message: '请先选择客户主体'
          })
        }
        GetContractListByNo({
          contract_no: i,
          page_size: 50,
          page_no: 1
        }).then(response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            const res_content = response.data.res_content
            if (res_content.data_list.length > 0) {
              if (res_content.data_list[0].signatory.indexOf(this.merchant_name) < 0) {
                return this.$message({
                  type: 'error',
                  message: '当前签署方未包含当前客户主体，不可添加'
                })
              }
              if (
                this.contract_ids && this.contract_ids.indexOf(
                  res_content.data_list[0].id
                ) > -1
              ) {
                this.$set(this.list[this.list.length - 1], 'contract_no', '')
                this.$message({
                  type: 'error',
                  message: '当前合同号已关联客户，不可重复添加！'
                })
              } else {
                this.$set(
                  this.list,
                  this.list.length - 1,
                  res_content.data_list[0]
                )
                if (this.isCanEdit) {
                  this.list.push({
                    id: '',
                    contract_no: '',
                    esign_name: ''
                  })
                }
                this.updateContractNo()
              }
            } else {
              this.$message({
                type: 'error',
                message: '此合同号不存在'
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
          page_size: 50,
          page_no: 1
        }).then(response => {
          this.loading = false
          if (response.data.res_status_code == 0) {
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
        if (element.esign_name == i) {
          if (this.contract_ids && this.contract_ids.indexOf(element.id) > -1) {
            this.$set(this.list[this.list.length - 1], 'esign_name', '')
            this.$message({
              type: 'error',
              message: '当前合同号已关联客户，不可重复添加！'
            })
          } else {
            this.$set(this.list, this.list.length - 1, element)
            if (this.isCanEdit) {
              this.list.push({
                id: '',
                contract_no: '',
                esign_name: ''
              })
            }
            this.updateContractNo()
          }
        }
      })
    },
    deleteContract(i, item) {
      this.del_contract_ids.push(item.id)
      this.list.splice(i, 1)
      this.updateContractNo()
    },
    updateContractNo() {
      const nos = []
      this.list.forEach(element => {
        if (element.id) {
          nos.push(element.id)
        }
      })
      this.$set(this, 'contract_ids', nos.join(','))
      this.$emit('update:contractIds', this.contract_ids)
    },
    parseTime,
    amountFormat,
    checkPermission
  }
}
</script>

