<!-- 请选择服务内容 -->
<template>
  <div>
    <div v-if="show" class="flex_between_center">
      <el-select
        v-model.trim="nc_id"
        :remote-method="remoteMethod"
        :loading="listLoading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择服务内容"
        @change="handleChange">
        <el-option
          v-for="item in moldList"
          :key="item.id"
          :label="item.goods_name"
          :value="item.id" />
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择关联服务内容"
      top="5vh"
      width="40%">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.goods_no"
            placeholder="服务内容编码"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.goods_name"
            placeholder="服务内容"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />

          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter" />
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="500"
          field-conf-method="Jinjia.CELEB.API.CelebPromoteServiceContentConfig.GetGoodsList"
          @refresh="getList"
          @rowClick="handleCurrentChange">
          <template slot-scope="scope" slot="action">
            <el-radio v-model="formdata.selectId" :label="scope.row.id">
              <span class="el-radio__label"></span>
            </el-radio>
          </template>
        </CommonTable>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible=false">取 消</el-button>
          <el-button :disabled ="formdata.selectId?false:true" type="primary" @click="handleAdd">确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import {
  getPageList
} from '@/api/system'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ChooseMold',
  components: {
    CommonTable
  },
  props: {
    ncId: {
      type: [String, Number],
      default: ''
    },
    ncName: {
      type: String,
      default: ''
    },
    typeCom: {
      type: String,
      default: ''
    },
    show: {
      type: Boolean,
      default: true
    },
    companyNo: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        shop_no: '',
        system_account_name: '',
        data_month: '',
        provider_name: ''
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      baseInfo: {},
      loading: false,
      type: ''
    }
  },

  watch: {
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.moldList = []
      this.getForm()
    },
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.moldList = []
      this.getForm()
    }
  },
  created() {
    this.getList()
  },

  methods: {
    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ id: this.nc_id, goods_name: this.nc_name })
    },

    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.listQuery.shop_no = ''
        this.listQuery.system_account_name = ''
        this.listQuery.data_month = ''
        this.listQuery.provider_name = ''
        this.$set(this.formdata, 'selectId', null)
        this.getList()
        this.dialogTableVisible = true
      })
    },

    /**
   * @description: 搜索
   * @param {type}
   * @return {type}
   */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
   * @description: 列表
   * @param {type}
   * @return {type}
   */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 获取列表
    getList(data = {}) {
      this.listLoading = true
      let listQuery = {}
      this.listQuery.company_no = this.companyNo || ''
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = { ...this.listQuery }
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'CelebPromoteServiceContentConfigModule',
        queryName: 'CelebPromoteServiceContentConfigGoodsList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          if (this.type === 'remote') {
            this.moldList = data_list
          } else {
            this.list = data_list
            this.total = total_count
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.type = ''
        this.listLoading = false
      })
    },

    /**
   * @description: 单选
   * @param {type}
   * @return {type}
   */
    handleCurrentChange({ row }) {
      this.currentSelectItem = row
      this.$set(this.formdata, 'selectId', row.id)
    },

    /**
   * @description: 确认
   * @param {type}
   * @return {type}
   */
    handleAdd() {
      this.$emit('select', this.currentSelectItem)
      this.dialogTableVisible = false
    },

    /**
   * @description: 远程搜索
   * @param {type}
   * @return {type}
   */
    remoteMethod(query) {
      if (query !== '') {
        this.listQuery.goods_name = query
        this.type = 'remote'
        this.getList()
      }
    },

    /**
   * @description: 远程搜索下拉获取code对应那么name
   * @param {type}
   * @return {type}
   */
    handleChange(item) {
      let activeItem = {}
      this.moldList.forEach(element => {
        if (element.id === item) {
          activeItem = element
        }
      })
      this.$emit('select', activeItem)
    }
  }
}

</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
display: none !important;
}
</style>
