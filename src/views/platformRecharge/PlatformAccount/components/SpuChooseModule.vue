<!-- 选择SPU -->
<template>
  <div>
    <div class="flex_between_center">
      <el-select
        v-model.trim="nc_id"
        :remote-method="remoteMethod"
        :loading="listLoading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择SPU"
        @change="handleChange">
        <el-option
          v-for="item in moldList"
          :key="item.spu_no"
          :label="item.spu_name"
          :value="item.spu_no" />
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen"/>
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择关联spu"
      top="5vh"
      width="1000px">
      <div>
        <div class="filter-container chooseMain">
          <el-input
            v-model="listQuery.spu_no"
            placeholder="SPU编码"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter" />

          <el-select
            v-model="listQuery.brand_code"
            :remote-method="remoteBrand"
            :disabled="Boolean(brandCode) "
            clearable
            remote
            placeholder="品牌"
            class="filter-item wth_200"
            filterable
          >
            <el-option
              v-for="item in brandList"
              :key="item.brand_code"
              :label="item.brand_name"
              :value="item.brand_code"
            />
          </el-select>
          <el-input
            v-model="listQuery.spu_name"
            placeholder="SPU名称"
            clearable
            filterable
            class="filter-item wth_200"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.level_3_id"
            filterable
            clearable
            placeholder="业务分类"
            class="filter-item wth_200"
          >
            <el-option v-for="item in levelList" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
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
            <el-radio v-model="formdata.selectId" :label="scope.row.spu_no">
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
  EexcuteDataSource,
  getPageList
} from '@/api/system'
import { GetBrandList } from '@/api/common'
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
    brandCode: {
      type: String,
      default: ''
    },
    brandName: {
      type: String,
      default: ''
    },
    systemAccountNo: {
      type: String,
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
        level_3_id: '',
        spu_no: '',
        spu_name: '',
        brand_code: '',
        system_account_no: ''
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      brandList: [],
      levelList: [],
      field_conf: {},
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
    },
    nc_id(newVal, oldVal) {
      this.$emit('update:ncId', newVal)
    },
    nc_name(newVal, oldVal) {
      this.$emit('update:ncName', newVal)
    },
    brandCode(newVal, oldVal) {
      if (newVal) {
        this.listQuery.brand_code = newVal
        this.brandList = [
          {
            brand_code: this.brandCode,
            brand_name: this.brandName
          }
        ]
      } else {
        this.listQuery.brand_code = ''
      }
    }
  },
  created() {
    this.getInfo()
    this.dataBaseHandle()
    this.getList()
  },

  methods: {
    /**
     * @description: 品牌级联数据回显处理
     * @param {*} data
     * @return {*}
     */
    dataBaseHandle() {
      if (this.ncId && this.moldList.length === 0) {
        this.nc_id = this.ncId
        this.nc_name = this.ncName
        this.getForm()
      }
      if (this.brandCode && this.brandList.length === 0) {
        this.brandList = [
          {
            brand_code: this.brandCode,
            brand_name: this.brandName
          }
        ]
      }
    },

    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ spu_no: this.nc_id, spu_name: this.nc_name })
    },

    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      EexcuteDataSource({ data_source_code: 'BusinessThirdClass' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.levelList = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
   * @description: 打开弹框
   * @param {type}
   * @return {type}
   */
    handleOpen() {
      this.$nextTick(() => {
        this.listQuery.spu_name = ''
        this.listQuery.spu_no = ''
        this.listQuery.brand_code = ''
        this.listQuery.level_3_id = ''
        this.listQuery.page_size = 50
        this.listQuery.page_no = 1
        this.dialogTableVisible = true
        this.listQuery.system_account_no = this.systemAccountNo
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
   * @description: 列表
   * @param {type}
   * @return {type}
   */
    getList(data = {}) {
      this.listLoading = true
      this.listQuery.brand_code = this.brandCode || this.listQuery.brand_code
      this.listQuery.system_account_no = this.systemAccountNo || this.listQuery.system_account_no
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
        docModel: 'ProductSPU',
        queryName: 'GetAssociationSpu',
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
      this.$set(this.formdata, 'selectId', row.spu_no)
    },

    /**
   * @description: 确认
   * @param {type}
   * @return {type}
   */
    handleAdd() {
      this.nc_id = this.currentSelectItem.spu_no
      this.nc_name = this.currentSelectItem.spu_name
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
        this.listQuery.spu_name = query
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
        if (element.spu_no === item) {
          activeItem = element
        }
      })
      this.nc_id = activeItem.spu_no
      this.nc_name = activeItem.spu_name
      this.$emit('select', activeItem)
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },

    /**
     * @description: 获取品牌
     * @param {*} name
     * @return {*}
     */
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false, status: 40 }).then(res => {
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}

</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
display: none !important;
}
</style>
