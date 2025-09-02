<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.company_name" placeholder="请输入客户主体" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.account" placeholder="请输入账户名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.bank_name" placeholder="请输入银行" class="filter-item" style="width: 200px;" clearable filterable @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.account_no" placeholder="请输入账号" class="filter-item" style="width: 200px;" clearable filterable @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.account_status"
            class="filter-item"
            style="width: 150px;"
            clearable
            placeholder="账户状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.account_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.status"
            filterable
            clearable
            placeholder="审批状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option
              v-for="item in baseInfo.BasicDataStatus"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" class="filter-item" type="primary" @click.native="handleExportExcel">导出</el-button>
          <el-button
            v-waves
            v-if="checkPermissionByMeta('customerAccount',this.$route.meta.page_functions)=='9'"
            class="filter-item"
            type="primary"
            icon="el-icon-plus"
            @click="handleCreate">新建</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="关系" prop="is_relation">
                  <el-select v-model="listQuery.is_relation" class="w100" clearable multiple filterable collapse-tags placeholder="请选择" @keyup.enter.native="handleFilter" >
                    <el-option
                      v-for="item in baseInfo.company_relation"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-model="listQuery.currency_code" class="w100" clearable placeholder="币种" multiple collapse-tags @keyup.enter.native="handleFilter" >
                    <el-option
                      v-for="item in baseInfo.currency"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="create_user_name">
                  <el-input v-trim v-model="listQuery.create_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="创建时间" prop="dateTime">
                  <el-date-picker
                    v-model="dateTime"
                    :picker-options="pickerOptions"
                    type="daterange"
                    size="mini"
                    value-format="yyyy-MM-dd"
                    format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    range-separator="至"
                    start-placeholder="创建时间开始"
                    end-placeholder="创建时间结束"
                    @keyup.enter.native="handleFilter"
                    @change="changeCreateTime"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="更新人" prop="update_user_name">
                  <el-input v-trim v-model="listQuery.update_user_name" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="更新时间" prop="updateTime">
                  <el-date-picker
                    v-model="updateTime"
                    value-format="yyyy-MM-dd"
                    style="width: 100%;vertical-align: middle;"
                    type="daterange"
                    range-separator="——"
                    start-placeholder="更新时间开始"
                    end-placeholder="更新时间结束"
                    @change="changeUpdateTime"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :selection="true"
      :total="total"
      :list-loading="listLoading"
      style="padding-top: 5px"
      height="72vh"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch' // 搜索组件
import Contextmenu from '@/components/Contextmenu' // 右键菜单
import Apis from '@/api/commonPage/commonList.js'
export default {
  name: 'CustomerAccountList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dateTime: '', // 查询range时间范围
      exportExcelFlag: false, // 导出excel时间慢
      updateTime: '', // 更新时间
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listLoading: true, // 列表加载loading
      field_conf: {}, // 动态表头
      total: 0,
      list: [],
      baseInfo: {},
      pickerOptions: {
        shortcuts: [
          {
            text: '今天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近3天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 3)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近7天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近15天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 15)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: '最近30天',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },

      activeTableRow: {} // 当前选中数据（点击到列表的行数据）
    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    exportBlob,

    /**
         * @description: 获取初始化信息
         * @param {type}
         * @return {type}
         */
    async getInfo() {
      GetBaseData({ codetypes: 'account_status,currency,company_relation,BasicDataStatus' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
      * @description: 清空查询条件
      * @param {type}
      * @return {type}
      */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExportExcel() {
      this.exportExcelFlag = true
      const listQuery = Object.assign({}, this.listQuery)

      // 检查并转换currency_code和is_relation字段
      listQuery.currency_code = Array.isArray(listQuery.currency_code) ? listQuery.currency_code.join(',') : ''
      listQuery.is_relation = Array.isArray(listQuery.is_relation) ? listQuery.is_relation.join(',') : ''

      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'CompanyBankAccount',
        queryName: 'GetCompanyBankAccount',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
        .finally(() => {
          this.exportExcelFlag = false
        })
    },

    /**
      * @description: 更改建单时间
      * @param {type}
      * @return {type}
      */
    changeCreateTime() {
      if (this.dateTime && this.dateTime.length === 2) {
        this.$set(this.listQuery, 'create_time_begin', this.dateTime[0] + ' 00:00:00')
        this.$set(this.listQuery, 'create_time_end', this.dateTime[1] + ' 23:59:59')
      } else {
        this.$set(this.listQuery, 'create_time_begin', '')
        this.$set(this.listQuery, 'create_time_end', '')
      }
      this.handleFilter()
    },

    /**
      * @description: 触发更新时间
      * @param {type}
      * @return {type}
      */
    changeUpdateTime() {
      if (this.updateTime && this.updateTime.length === 2) {
        this.$set(this.listQuery, 'update_time_begin', this.updateTime[0] + ' 00:00:00')
        this.$set(this.listQuery, 'update_time_end', this.updateTime[1] + ' 23:59:59')
      } else {
        this.$set(this.listQuery, 'update_time_begin', '')
        this.$set(this.listQuery, 'update_time_end', '')
      }
      this.handleFilter()
    },

    /**
      * @description: 查询
      * @param {type}
      * @return {type}
      */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)

      // 检查并转换currency_code和is_relation字段
      listQuery.currency_code = Array.isArray(listQuery.currency_code) ? listQuery.currency_code.join(',') : ''
      listQuery.is_relation = Array.isArray(listQuery.is_relation) ? listQuery.is_relation.join(',') : ''

      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'CompanyBankAccount',
        queryName: 'GetCompanyBankAccount',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
         * @description: 创建客商银行账户
         * @param {type}
         * @return {type}
         */
    handleCreate() {
      this.$router.push({
        path: '/finance/MerchantBankAccount/merchantBankAccountDetail',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          businessType: 8,
          backPath: '/finance/merchantBankAccount'
        }
      })
    },

    /**
      * @description: 查看客商银行账户详情
      * @param {type}
      * @return {type}
     */
    handleOpenDetail(activeTableRow) {
      this.$router.push({
        path: '/finance/MerchantBankAccount/merchantBankAccountDetail',
        query: {
          t: +new Date(),
          backUrl: '/finance/merchantBankAccount',
          type: '2',
          businessType: 8,
          id: activeTableRow.id
          // name: this.activeTableRow.name
        }
      })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
