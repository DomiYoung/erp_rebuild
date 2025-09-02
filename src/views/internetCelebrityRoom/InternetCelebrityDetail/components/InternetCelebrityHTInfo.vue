<template>
  <div>
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.contract_type"
            clearable
            filterable
            placeholder="全部类型"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['celebrity_info_contract_type']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.contract_no"
            placeholder="合同号"
            clearable
            filterable
            style="width: 180px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.erp_name"
            placeholder="合同名称"
            clearable
            filterable
            style="width: 180px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-trim
            v-model="listQuery.expire_time"
            type="date"
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy - MM - dd "
            value-format="yyyy-MM-dd"
            placeholder="合同到期日"
            @keyup.enter.native="handleFilter"/>
        </div>
        <div slot="searchButton" class="ml_10">
          <el-button
            v-waves
            :loading="listLoading"
            class="filter-item primary-btn"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-button
            v-waves
            v-if="canEdit"
            class="filter-item"
            round
            type="primary"
            @click="handleCreate"
          >关联合同</el-button
          >
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      ref="CommonTable"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      height="60vh"
      @refresh="getList"
    >
      <template v-if="canEdit" slot="operate" slot-scope="slotProps">
        <el-button type="text" @click="handleDel(slotProps.row)">删除关联</el-button>
      </template>
      <template slot="contract_type_name" slot-scope="slotProps">
        <div
          v-if="canEdit">
          <el-button v-if="slotProps.row.contract_type&&!slotProps.row.is_change" type="text" @click="handleEdit(slotProps.row)">{{ slotProps.row.contract_type_name }}</el-button>
          <el-select
            v-trim
            v-if="(!slotProps.row.contract_type||slotProps.row.is_change)"
            v-model="slotProps.row.contract_type"
            clearable
            filterable
            placeholder="全部类型"
            style="width: 120px;"
            @change="changeContractType(0,slotProps.row)"
          >
            <el-option
              v-for="item in baseInfo['celebrity_info_contract_type']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
          /></el-select>
        </div>
        <span v-else>{{ slotProps.row.contract_type_name }}</span>
      </template>
      <!-- 合同号 -->
      <template slot="contract_no" slot-scope="slotProps">
        <div>
          <ContractFile :contract-no="slotProps.row.contract_no" :can-edit="false" />
        </div>
      </template>
    </CommonTable>

    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisible" :append-to-body="true" top="2vh" title="关联合同" width="90%">
      <div>
        <ListofContracts ref="ListofContracts" :height="600" :dialog-visible="dialogVisible" @handleCloseDialog="handleCloseDialog" />
      </div>
    </el-dialog>
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  GetCelebrityInfoContractList,
  SetCelebrityInfoContract,
  DeleteCelebrityInfoContract
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import { deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import ContractFile from '@/components/ContractFile'
import ListofContracts from '@/views/ContractSign/ListofContracts'
export default {
  name: 'InternetCelebrityHTInfo',
  directives: {
    waves
  },
  components: { AdvancedSearch, CommonTable, ContractFile, ListofContracts },
  props: {
    celebrity_id: {
      type: [String, Number],
      reqiure: true,
      default: null
    },
    is_inside: {
      type: [String, Number],
      default: null
    }
  },
  data() {
    return {
      tableKey: 1,
      listLoading: false,
      list: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      baseInfo: {},
      fieldConf: {},
      dialogVisible: false,
      contract_ids: '',
      canEdit: false
    }
  },
  watch: {
    is_inside: {
      handler(val) {
        this.canEdit =
              (val &&
                checkPermissionByMeta(
                  'isInsideEditHTInfo',
                  this.$route.meta.page_functions
                ) == '9') || (!val &&
                checkPermissionByMeta(
                  'notInsideEditHTInfo',
                  this.$route.meta.page_functions
                ) == '9')
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.getList()
    this.getInfo()
  },
  methods: {
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'celebrity_info_contract_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      GetCelebrityInfoContractList({ celeb_id: this.celebrity_id, ...this.listQuery, ...tableListQuery }).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.fieldConf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleCreate() {
      this.dialogVisible = true
    },
    // 删除关联
    handleDel(row) {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityInfoContract({
          id: row.id,
          contract_ids: '',
          celeb_id: this.celebrity_id,
          contract_type: row.contract_type
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    handleEdit(row) {
      this.$set(row, 'is_change', true)
    },
    // 关联，修改合同
    changeContractType(type, row) {
      const params = {
        celeb_id: this.celebrity_id
      }
      if (row && !type) { // 修改
        this.$set(params, 'id', row.id)
        this.$set(params, 'contract_type', row.contract_type)
      } else {
        this.$set(params, 'contract_ids', this.contract_ids)
      }
      SetCelebrityInfoContract({ ...params }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功!'
          })
          row && this.$set(row, 'is_change', false)
          this.dialogVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCloseDialog(val) {
      let contractArr = []
      contractArr = val && deepClone(val)
      if (!contractArr || contractArr.length < 1) {
        this.dialogVisible = false
      } else if (contractArr && contractArr.length > 0) {
        this.contract_ids = (contractArr.map(c => c.id)).join(',')
        this.changeContractType(1)
      }
    },
    deepClone,
    checkPermissionByMeta
  }
}
</script>
