<!-- 选择所属推广方案 -->
<template>
  <div>
    <div v-if="show" class="flex_between_center">
      <el-select
        v-model.trim="project_id"
        :remote-method="remoteProjectMethod"
        :loading="listLoading"
        class="w100"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择推广方案"
        @change="handleChange"
      >
        <el-option
          v-for="item in moldList"
          :key="item.project_id"
          :label="item.project_name"
          :value="item.project_id"
        />
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpen" />
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择推广方案"
      top="5vh"
      width="66%"
    >
      <div>
        <div class="filter-container chooseMain">
          <el-select
            v-model="listQuery.brand_code"
            :remote-method="
              (query) => {
                remoteMethod(query, 'GetBrandListForRemote');
              }
            "
            clearable
            placeholder="请选择品牌"
            remote
            filterable
            class="filter-item"
          >
            <el-option
              v-for="item in brandList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
          <el-input
            v-model="listQuery.goods_name"
            placeholder="推广商品"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.promote_name"
            placeholder="推广方案名"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-model="listQuery.promote_time"
            type="month"
            placeholder="选择月"
            clearable
            class="filter-item wth_150"
            value-format="yyyy-MM"
          />
          <el-input
            v-model="listQuery.leader_user_name"
            placeholder="负责人"
            clearable
            filterable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter"
          />

          <el-button
            icon="el-icon-search"
            class="filter-item"
            type="primary"
            @click="handleFilter"
          />
        </div>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="500"
          :field-conf="field_conf"
          @refresh="getList"
          @rowClick="rowClickHandle"
        />
      </div>
    </el-dialog>

  </div>
</template>
<script>
import { getPageList, EexcuteDataSource } from '@/api/system'
import CommonTable from '@/components/CommonTable'
import { debounce } from 'lodash'
import { GetUserListField } from '@/api/erpCommon'
import { getNameByValue } from '@/utils/index'

export default {
  name: 'ChooseMold',
  components: {
    CommonTable
  },
  props: {
    companyNo: {
      type: [String, Number],
      default: ''
    },
    show: {
      type: Boolean,
      default: true
    },
    projectId: {
      type: [String, Number],
      default: ''
    },
    projectName: {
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
        status: '10',
        goods_name: '',
        promote_name: '',
        promote_time: '',
        leader_user_name: '',
        project_type: '0,2'
      },
      project_id: '', // 选择的系统账户
      list: [],
      field_conf: {},
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      brandList: [],
      baseInfo: {},
      loading: false,
      type: '',
      moldList: []
    }
  },

  watch: {
    projectId(newVal, oldVal) {
      this.project_id = newVal
      this.moldList = []
      this.getForm()
    },
    projectName(newVal, oldVal) {
      this.nc_name = newVal
      this.moldList = []
      this.getForm()
    }
  },
  created() {

  },

  methods: {
    getNameByValue,

    /**
   * @description: 远程搜索下拉数据源回显
   * @param {type}
   * @return {type}
   */
    getForm() {
      this.moldList.push({ project_id: this.projectId, project_name: this.projectName })
    },
    /**
   * @description: 远程搜索
   * @param {type}
   * @return {type}
   */
    remoteProjectMethod(query) {
      if (query !== '') {
        this.listQuery.promote_name = query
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
        if (element.project_id === item) {
          activeItem = element
        }
      })
      this.$emit('select', activeItem)
    },

    /**
     * @description: 打开弹框
     * @param {type}
     * @return {type}
     */
    handleOpen() {
      this.$nextTick(() => {
        if (localStorage.getItem('redSearch')) {
          const obj = JSON.parse(localStorage.getItem('redSearch'))
          this.$set(this, 'listQuery', obj)
          if (obj.brand_code && obj.brand_name) {
            this.brandList = [{
              strKey: obj.brand_name,
              strValue: obj.brand_code
            }]
          }
        }
        this.type = ''
        this.getFieldList()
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
      // 搜索项本地存储
      this.searchLocalstorage()
      this.getList()
    },

    // 搜索项本地存储
    searchLocalstorage() {
      // 处理品牌
      if (this.listQuery.brand_code) {
        this.listQuery.brand_name = getNameByValue(this.brandList, this.listQuery.brand_code, 'strValue', 'strKey')
      }
      localStorage.setItem('redSearch', JSON.stringify(this.listQuery))
    },

    // 获取表头
    getFieldList() {
      const params = {
        function_method: 'GetPromotionPlanPopUp'
      }
      GetUserListField(params).then((response) => {
        if (response.data.res_status_code === '0') {
          response.data.res_content.field_list.forEach(item => {
            if (item.field_code === 'action') {
              item.is_show = 0
            }
          })
          this.$set(this, 'field_conf', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
        docModel: 'PromotionPlanModule',
        queryName: 'GetList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params)
        .then((res) => {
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
        })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 单选
     * @param {type}
     * @return {type}
     */
    rowClickHandle({ row }) {
      if (this.show) {
        this.moldList = [row]
        this.project_id = row.project_id
      }
      this.$emit('select', row)
      this.dialogTableVisible = false
    },

    /**
   * @description: 品牌远程搜索
   * @param {*} query
   * @return {*}
   */
    remoteMethod(query, codeName) {
      if (query) {
        this.GetGoodsList(query, codeName)
      } else {
        this.brandList = []
      }
    },

    GetGoodsList: debounce(async function(query, codeName) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message.error('请求发生错误')
      }
    }, 500)
  }
}
</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
</style>
