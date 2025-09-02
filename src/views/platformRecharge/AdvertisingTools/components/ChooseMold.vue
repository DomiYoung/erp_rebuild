<!-- 选择关联费用 -->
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
        placeholder="请选择"
        @change="handleChange">
        <el-option
          v-for="item in moldList"
          :key="item.cost_code"
          :label="item.cost_type_name"
          :value="item.cost_code" />
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="引用费用类型"
      top="5vh"
      width="40%">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.goods_no"
            placeholder="费用编码"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-model="listQuery.goods_name"
            placeholder="费用类型"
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
          :field-conf="field_conf"
          @refresh="getList"
          @rowClick="handleCurrentChange">
          <template slot-scope="scope" slot="action">
            <el-radio v-model="formdata.selectId" :label="scope.row.cost_code">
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
import { getPageList } from '@/api/system'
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
    /**
     * 是否显示全部
     * 默认展示全部
     * 特殊值目前是在费用申请单列表=》费用申请单详情
     * 里面选择单据类型=一般费用申请单
     * 选择特定的费用名称
     * 传递参数 doc_type=2
     */
    isShowAll: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        goods_name: '',
        goods_no: ''
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      field_conf: {},
      loading: false,
      type: ''
    }
  },

  watch: {
    // 监听code传入
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.moldList = []
      this.getForm()
    },
    // 监听name传入
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.moldList = []
      this.getForm()
    }
  },
  methods: {

    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ cost_code: this.nc_id, cost_type_name: this.nc_name })
    },

    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.listQuery.goods_no = ''
        this.listQuery.goods_name = ''
        this.listQuery.page_size = 50
        this.listQuery.page_no = 1
        !this.isShowAll && (this.listQuery.doc_type = 2)
        this.dialogTableVisible = true
        this.$set(this.formdata, 'selectId', null)
        this.getList()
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
   * @description: 获取列表
   * @param {type}
   * @return {type}
   */
    getList(data = {}) {
      this.listLoading = true
      let listQuery = {}
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = Object.assign({}, this.listQuery)
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'AdvertisingToolCostModule',
        queryName: 'GetAdvertisingToolCostModule',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          if (this.type === 'remote') {
            this.moldList = data_list
          } else {
            this.list = data_list
            this.field_conf = field_conf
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
      this.$set(this.formdata, 'selectId', row.cost_code)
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
        if (element.cost_code === item) {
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
