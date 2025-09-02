<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-06-15 16:36:10
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-select
        v-trim v-model="listQuery.brand_code"
        :remote-method="remoteBrand"
        class="filter-item"
        clearable
        filterable
        remote
        style="width: 240px;"
        placeholder="品牌名称"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-select
        v-trim v-model="listQuery.shop_no"
        :remote-method="remoteShop"
        class="filter-item"
        filterable
        remote
        clearable
        style="width: 240px;"
        placeholder="店铺名称"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新建</el-button>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <CommonTable :list="list" :total="total" :field-conf="fieldConf" :selection="true" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="use" slot-scope="slotProps">
        <div v-if="slotProps.row.use">
          <el-popover :width="slotProps.row.use.length>4?'270':'135'" placement="left" trigger="hover">
            <el-row :gutter="8">
              <el-col v-for="(item,index) in slotProps.row.use" :key="index" :span="slotProps.row.use.length>4?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="slotProps.row.use&&slotProps.row.use.length>1" slot="reference" :class="[{'colord9': slotProps.row.use>0}, 'primarycolor', 'cp']">({{ slotProps.row.use.length }}){{ slotProps.row.use[0] }}</span>
          </el-popover>
          <span v-show="slotProps.row.use&&slotProps.row.use.length==1" class="primarycolor cp">{{ slotProps.row.use[0] }}</span>
        </div>
      </template>
    </CommonTable>

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="hr_brand_shop_mapping_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog v-if="dialogFormVisible" :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="800px">
      <el-form ref="sendsure" :rules="rules" :model="formdata" label-position="right" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="店铺" prop="shop_no">
              <el-select
                v-trim v-model="formdata.shop_no"
                :remote-method="remoteShop"
                class="filter-item"
                filterable
                remote
                clearable
                style="width: 240px;"
                placeholder="请选择店铺"
                @change="changeShop">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row >
          <el-form-item label="品牌" prop="brand_code">
            <el-transfer
              v-if="!formdata.id"
              v-trim v-model="formdata.brand_code"
              :titles="['品牌', '已关联品牌']"
              :data="transferBrandList"
              filterable/>
            <el-input v-else v-trim v-model="formdata.brand_name" disabled />
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="备注" prop="remark">
            <el-input
              :rows="2"
              v-trim v-model="formdata.remark"
              type="textarea"
              placeholder="请输入备注" />
          </el-form-item>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitSure()">创建</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import Apis from '@/api/ypOrder/hrppList'
import {
  GetBaseData,
  GetShopByUser,
  GetBrandList
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { addClac } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'HrppList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    Log
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      total: 0,
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      baseInfo: {},
      titleName: '新增',
      dialogFormVisible: false, //
      rules: {
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: ['blur', 'change']
          }
        ],
        brand_code: [
          {
            required: true,
            message: '请选择品牌',
            trigger: ['blur', 'change']
          }
        ]
      },
      formdata: {
        brand_code: '',
        shop_no: ''
      },
      submitLoading: false,
      useSearchData: [], // 查询条件 用途
      useData: [], // 用途
      deptList: [], // 部门列表
      auditList: [], // 审核人列表
      shopList: [],
      brandList: [],
      transferBrandList: [] //
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    addClac,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Apis.GetHrBrandShopMppingList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          // this.list = [ ...data_list ].map( item => {
          //     item['use'] = item['use'] && item['use'].split(',');
          //     return item;
          // });
          this.list = data_list
          this.total = total_count
          this.fieldConf = field_conf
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
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
            'GoodsSampleFinancialEntryAccount'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetBrandList({ }).then(res => {
        if (res.data.res_status_code == 0) {
          const res_content = res.data.res_content
          let arr = []
          arr = res_content.slice(0)
          this.transferBrandList = arr.map(item => {
            return {
              key: item['brand_code'],
              label: item['brand_name'],
              disabled: false
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteShop(query) {
      if (query) {
        this.GetShopList(query)
      } else {
        this.shopList = []
      }
    },
    /**
     * @description: 获取店铺
     * @param {*} name
     * @return {*}
     */
    GetShopList(name) {
      GetShopByUser({ ...this.queryList, shop_name: name }).then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      console.log(query)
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
      GetBrandList({ ...this.queryList, brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content
          // this.transferBrandList = res.data.res_content;
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 下单
     * @param {*}
     * @return {*}
     */
    handleCreate() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.formdata = {}
      this.shopList = []
    },
    /**
     * @description: 删除
     * @param {*}
     * @return {*}
     */
    handleDelete(row) {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Apis.DeleteHrBrandShopMpping({
            id: row.id
          }).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    handleEdit(row) {
      const _row = { ...row }
      this.dialogFormVisible = true
      this.formdata = {}
      if (_row['brand_code'].indexOf(',') > 0) {
        _row['brand_code'] = _row['brand_code'].split(',').map(item => {
          return +item
        })
      } else {
        _row['brand_code'] = [_row['brand_code']]
      }

      this.formdata = _row
      this.titleName = '编辑'
      this.shopList = [{
        shop_no: row.shop_no,
        shop_name: row.shop_name
      }]
    },
    /**
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      Apis.ExportHrBrandShopMppingList(this.listQuery).then(
        response => {
          if (response.data.res_status_code == 0) {
            setTimeout(window.open(response.data.res_content), 500)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description: 创建
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          const formdata = { ...this.formdata }
          formdata['brand_code'] = formdata['brand_code'] && formdata['brand_code'].join(',')
          Apis.SaveHrBrandShopMpping(formdata).then(response => {
            this.submitLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '创建成功'
              })
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    changeShop() {}
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    .padding-10-container.app-container {
        padding: 0px;
    }
</style>
