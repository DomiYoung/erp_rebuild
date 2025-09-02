<!--
 * @Descripttion: 业务员关系表
 * @Author: WangQi
 * @Date: 2021-01-11 10:36:35
 * @LastEditors: WangQi
 * @LastEditTime: 2021-01-21 11:54:26
-->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-cascader
        v-trim
        v-model="listQuery.group_channel_id"
        :props="defaultProps"
        :options="options"
        clearable
        placeholder="选择渠道"
        class="filter-item"
        style="width:150px;"/>
      <el-input
        v-trim
        v-model="listQuery.shop_name"
        clearable
        filterable
        placeholder="请输入店铺名称"
        style="width:200px;"
        class="filter-item"/>
      <el-input
        v-trim
        v-model="listQuery.seller_nickname"
        clearable
        filterable
        placeholder="请输入客户网名"
        style="width:200px;"
        class="filter-item"/>
      <el-input
        v-trim
        v-model="listQuery.sales_unit_name"
        clearable
        filterable
        placeholder="请输入业务员名称"
        style="width:200px;"
        class="filter-item"/>
      <el-checkbox v-trim v-model="listQuery.related" :true-label="1" :false-label="0">未关联客户网名</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleOpenSeller">新建关系</el-button>
      <el-button v-waves class="filter-item" type="default" round icon="el-icon-upload2" @click="handleImportOpen">导入
      </el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :height="tableHeight"
      :cell-class-name="cellClass"
      :key="0"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      style="width:100%;"
      header-cell-class-name="headerstyle2"
      @row-contextmenu="openMenu"
      @header-contextmenu="openHeaderMenu"
      @cell-click="handleShopDetail">
      <el-table-column width="40" label=" " type="index" align="center"/>
      <el-table-column label="业务员" prop="sales_unit_name" align="left"/>
      <el-table-column label="一级渠道" prop="one_level_channel" align="left"/>
      <el-table-column label="二级渠道" prop="two_level_channel" align="left"/>
      <el-table-column label="关联店铺" prop="fx_shop_name" align="left" width="250">
        <template slot-scope="scope">
          <span v-if="scope.row.shop_name_list">
            <span v-if="scope.row.shop_name_list.length>1" style="color: #4D939F">({{ scope.row.shop_name_list.length }})</span>
            <span>{{ scope.row.shop_name_list[0] }}</span>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="status_name" align="center">
        <template slot-scope="scope">
          <span :style="{color:(scope.row.user_status==1?'#069737':'')}">{{ scope.row.status_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" prop="create_user_name" align="left" width="100"/>
      <el-table-column label="创建时间" prop="create_time_yyyymmdd" align="left"/>
      <el-table-column label="更新人" prop="update_user_name" align="left" width="100"/>
      <el-table-column label="更新时间" prop="update_time_yyyymmdd" align="left"/>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.user_status == 1" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder" @click.native="handleDetail(activeTableRow.user_id)">
          <span>详情</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新建业务员关系模态框 -->
    <el-dialog :visible.sync="dialogSellerVisible" :modal-append-to-body="false" :close-on-click-modal="false" title="配置业务员与店铺关系" width="800px">
      <el-form ref="sellerData" :model="sellerData" :rules="rules" label-position="right" label-width="80px">
        <el-form-item label="业务员" prop="user_id">
          <el-select
            v-trim
            ref="select"
            v-model="sellerData.user_id"
            :remote-method="remoteSeller"
            :disabled="flag!=='create'"
            clearable
            filterable
            remote
            placeholder="业务员"
            style="width:100%;"
            @change="handleSellerChange($event,true)"
            @clear="clearSellerData">
            <el-option v-for="item in sellerList" :key="item.user_id" :label="item.sales_unit_name" :value="item.user_id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="所在渠道" prop="channel_type">
          <el-select v-trim v-model="sellerData.channel_type" clearable filterable disabled placeholder="渠道" style="width:100%;">
            <el-option v-for="item in sellerList" :key="item.sales_unit_name + item.user_id" :label="item.channel" :value="item.channel_type"/>
          </el-select>
        </el-form-item>
        <div>
          <span class="addcolor inline-block" style="margin: 0 4px 10px 0;">*</span><label class="targetColor fz-m">关联店铺</label>
          <el-table
            v-loading="shopLoading"
            ref="table2"
            :key="3"
            :data="sellerData.shop_list"
            border
            fit
            stripe
            highlight-current-row
            height="400"
            class="tableStyle2"
            header-cell-class-name="headerstyle2">
            <el-table-column width="40" label=" " prop="index" align="center">
              <template slot-scope="scope">
                <span v-if="scope.$index != sellerData.shop_list.length - 1">{{ scope.$index + 1 }}</span>
              </template>
            </el-table-column>
            <el-table-column label="店铺名称" prop="shop_name" align="left" width="120">
              <template slot-scope="scope">
                <span v-if="scope.row.fx_shop_name">{{ scope.row.fx_shop_name }}</span>
                <el-select v-trim v-else v-model="scope.row[shop_name]" :remote-method="remoteShop" clearable filterable remote placeholder="请选择店铺" style="width:100%;" @change="handleShopChange(scope.row)">
                  <el-option v-for="item in shopList" :key="item.fx_shop_name" :label="item.fx_shop_name" :value="item[shop_name]"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="客户网名" prop="seller_nickname" align="left">
              <template slot-scope="scope">
                <div v-if="scope.$index != sellerData.shop_list.length - 1" class="flex_between_center">
                  <span class="nickName">{{ scope.row.seller_nickname }}</span>
                  <el-link type="primary" class="fr" @click="handleToSellerList">关联网名</el-link>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="关联日期" prop="active_time_from" align="left" width="150">
              <template slot-scope="scope">
                <el-date-picker v-trim v-if="scope.$index != sellerData.shop_list.length - 1" v-model="scope.row.active_time_from" :picker-options="pickerOptions" clearable type="date" style="width:100%" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="请选择日期"/>
              </template>
            </el-table-column>
            <el-table-column width="35" align="center">
              <template slot-scope="scope">
                <span v-if="scope.$index != sellerData.shop_list.length - 1" class="el-icon-delete addcolor cp fz-ll" @click="handleDelete(scope.row,scope.$index)"></span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSellerVisible = false">取消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="saveSalesShop()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogShopVisible" :append-to-body="true" title="关联店铺" width="1130px">
      <div class="shopName">
        <span v-for="(item,index) in this.shop_name_list" :key="item + index" class="detail">{{ item }}</span>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :example-file-url="exampleFileUrl" :example-file-name="exampleFileName" @submitFile="submitFile" />
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Api from '@/api/distributions/sellerRelationList'
import ApiCommon from '@/api/brandTarget/common'
import UploadTemplate from '@/components/UploadTemplate'
import { parseTime } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'SellerRelationList',
  components: { Pagination, Contextmenu, UploadTemplate },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        group_channel_id: []
      },
      activeTableRow: {},
      listLoading: false,
      field_conf: {},
      defaultProps: {
        value: 'group_id',
        label: 'group_name',
        children: 'two_levels',
        checkStrictly: true
      },
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() // 只能选未来天
        }
      },
      options: [],
      shopList: [],
      sellerList: [],
      exampleFileUrl: process.env.BASE_Download_API + 'Templates/业务员与店铺关系导入模板.xlsx', // 模板导入实例文件地址
      exampleFileName: '业务员与店铺关系导入模板', // 模板导入实例文件名称
      dialogSellerVisible: false,
      sellerData: {
        shop_list: []
      },
      rules: {
        user_id: [{ required: true, message: '请选择业务员', trigger: 'change' }]
      },
      remoteQuery: {
        page_size: 50,
        page_no: 1
      },
      shopLoading: false,
      saveLoading: false,
      existShopArr: [],
      shop_name_list: [],
      dialogShopVisible: false,
      flag: false,
      beforeStorageValue: '', // 中介值
      changeStoreVisible: false
    }
  },
  computed: {
    shop_name() {
      return this.sellerData.channel_type == 0 ? 'fx_shop_name' : 'df_shop_no'
    }
  },
  watch: {
    'sellerData.user_id': {
      deep: true,
      immediate: true,
      handler: function(val, old) {
        if (this.beforeStorageValue) {
          if (val !== this.beforeStorageValue) {
            this.changeStoreVisible = true
          }
        }
      }
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    getInfo() {
      ApiCommon.GetGroupList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.options = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.getBcstSalemanList()
    },
    getBcstSalemanList(sales_unit_name) {
      const remoteQuery = Object.assign({}, this.remoteQuery)
      if (sales_unit_name) {
        remoteQuery.sales_unit_name = sales_unit_name
      }
      this.flag == 'create' ? remoteQuery.related = 1 : ''
      Api.GetBcstSalemanList({ ...remoteQuery }).then((res) => { // related=1 过滤已建关系的业务员
        if (res.data.res_status_code == 0) {
          this.sellerList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getBcstFxShopList(shop_name) {
      const remoteQuery = Object.assign({}, this.remoteQuery)
      remoteQuery.shop_name = shop_name
      remoteQuery.channel_type = this.sellerData.channel_type
      Api.GetBcstFxShopList(remoteQuery).then((res) => {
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
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.group_channel_id.length > 0) {
        listQuery.group_channel_id = listQuery.group_channel_id[listQuery.group_channel_id.length - 1]
      } else {
        listQuery.group_channel_id = ''
      }
      Api.GetBcstSalemanConfigList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 新建
    handleOpenSeller() {
      this.flag = 'create'
      this.getBcstSalemanList()
      this.$set(this.sellerData, 'user_id', undefined)
      this.$set(this.sellerData, 'channel_type', undefined)
      this.$set(this, 'beforeStorageValue', undefined)
      this.$set(this, 'existShopArr', [])
      this.$set(this.sellerData, 'shop_list', [])
      this.$set(this, 'shopList', [])
      this.dialogSellerVisible = true
      this.$nextTick(() => {
        this.$refs.sellerData.clearValidate()
        this.sellerData.shop_list.push({ fx_shop_name: '' })
      })
    },
    // 右键修改
    handleEdit(row) {
      this.flag = 'edit'
      this.getBcstSalemanList()
      this.dialogSellerVisible = true
      this.shopLoading = true
      Api.GetBcstSalemanConfigDeatilList({ user_id: row.user_id }).then((res) => {
        this.shopLoading = false
        if (res.data.res_status_code == 0) {
          const resData = res.data.res_content
          const shop_list = resData.detail_view_list
          const list = []
          this.$set(this.sellerData, 'user_id', resData.master_view.user_id)
          this.$set(this.sellerData, 'channel_type', resData.master_view.channel_type)
          if (shop_list && shop_list.length > 0) {
            shop_list.forEach(el => {
              list.push({
                id: el.id,
                df_shop_no: el.df_shop_no,
                fx_shop_name: el.fx_shop_name,
                seller_nickname: el.seller_nickname,
                active_time_from: this.parseTime(el.active_time_from, '{y}-{m}-{d}')
              })
            })
          }
          list.push({ fx_shop_name: '' })
          this.$set(this.sellerData, 'shop_list', list)
          this.$set(this, 'shopList', [])
          this.shopAttrCode()
          this.$nextTick(() => {
            this.$refs.sellerData.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键详情
    handleDetail(user_id) {
      this.$router.push({
        name: 'sellerRelationDetail',
        query: {
          user_id: user_id,
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
    },
    handleUpload() {},
    // 打开导入弹框
    handleImportOpen() {
      this.$refs.uploadTemplate.handleOpen()
    },
    // 保存导入
    submitFile(file_path) {
      Api.ImportBcstSalemanConfig({
        filePath: file_path
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          if (res.data.res_message) {
            this.$message({
              type: 'warning',
              message: res.data.res_message
            })
          } else {
            this.$message({
              type: 'success',
              message: '导入成功'
            })
          }
          this.$refs.uploadTemplate.handleClose()
          this.handleFilter()
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 业务员改变时获取渠道
    handleSellerChange(user_id) {
      if (user_id) {
        this.sellerList.forEach(item => {
          if (user_id == item.user_id) {
            if (this.sellerData.channel_type !== undefined && this.sellerData.channel_type !== item.channel_type &&
             this.sellerData.shop_list.length > 1) {
              // 当渠道也改变时 加提示框是否切换 确定时清空业务员关联的店铺
              this.$confirm('此操作会清空关联店铺列表数据，是否继续', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }).then(() => {
                this.$set(this.sellerData, 'channel_type', item.channel_type)
                this.$set(this.sellerData, 'shop_list', [])
                this.$set(this, 'shopList', [])
                this.$set(this, 'existShopArr', [])
                this.$set(this.sellerData, 'user_id', user_id)
                this.sellerData.shop_list.push({ fx_shop_name: '' })
                this.beforeStorageValue = this.sellerData.user_id
                this.changeStoreVisible = false
                this.$refs.select.blur()
              }).catch(() => {
                this.changeStoreVisible = false
                this.$set(this.sellerData, 'user_id', this.beforeStorageValue)
                this.$refs.select.blur()
              })
            } else {
              this.beforeStorageValue = this.sellerData.user_id
              this.$set(this.sellerData, 'channel_type', item.channel_type)
            }
          }
        })
      } else {
        this.clearSellerData()
      }
    },
    remoteSeller(query) {
      if (query !== '') {
        this.getBcstSalemanList(query)
      } else {
        this.shopList = []
      }
    },
    remoteShop(query) {
      if (this.sellerData.channel_type == null) {
        return this.$message({
          type: 'warning',
          message: '请先选择业务员'
        })
      }
      if (query !== '') {
        this.getBcstFxShopList(query)
      } else {
        this.shopList = []
      }
    },
    clearSellerData() {
      this.$set(this.sellerData, 'channel_type', ' ')
    },
    // 添加店铺 获取客户网名、校验当前店铺在当前关联日期是否关联其他人
    handleShopChange(item) {
      const active_time = this.parseTime(new Date(new Date().getTime() + 1 * 24 * 60 * 60 * 1000), '{y}-{m}-{d}') // 明天
      // 去重
      if (this.existShopArr.indexOf(item[this.shop_name]) > -1) {
        this.$set(item, [this.shop_name], '')
        return this.$message({
          type: 'warning',
          message: '存在相同店铺，请重新选择'
        })
      }
      if (item[this.shop_name] && this.shopList.length > 0) {
        this.shopList.forEach(el => {
          if (item[this.shop_name] == el[this.shop_name]) {
            this.$set(item, 'from_user_id', el.from_user_id)
            this.$set(item, 'seller_nickname', el.seller_nickname) // 获取客户网名
            const active_time_from = this.parseTime(el.active_time_from, '{y}-{m}-{d}') // 当前关联日期
            if (active_time_from) {
              this.$set(item, 'active_time_from', active_time_from)
              this.$message({
                type: 'warning',
                message: `当前${el.fx_shop_name}店铺，已在${active_time_from}日，关联业务员${el.from_user_name}， 可从${active_time}日关联当前业务员`,
                duration: 5000
              })
            } else {
              this.$set(item, 'active_time_from', active_time)
            }
          }
        })
      }
      this.shopAttrCode()
      this.sellerData.shop_list.push({ fx_shop_name: '' })
    },
    // 删除行数据
    handleDelete(item, index) {
      this.sellerData.shop_list.splice(index, 1)
      // 标记list删除当前行
      this.existShopArr.forEach((a, i) => {
        if (item[this.shop_name] == a) {
          this.existShopArr.splice(i, 1)
        }
      })
    },
    // 保存业务员与店铺关系
    saveSalesShop() {
      this.$refs['sellerData'].validate(valid => {
        if (valid) {
          const sellerData = Object.assign({}, this.sellerData)
          // 删除空白行
          sellerData.shop_list = this.sellerData.shop_list.filter(item => {
            return item.active_time_from
          })
          let flag = true
          if (sellerData.shop_list.length > 0) {
            sellerData.shop_list.forEach(el => {
              delete el.active_time
              delete el.from_user_name
              if (!el.active_time_from) {
                flag = false
              }
            })
            if (!flag) {
              return this.$message({
                type: 'warning',
                message: '请选择关联日期'
              })
            }
            this.saveLoading = true
            Api.SaveBcstSalemanConfig(sellerData).then(res => {
              this.saveLoading = false
              if (res.data.res_status_code == 0) {
                this.dialogSellerVisible = false
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            return this.$message({
              type: 'warning',
              message: '请选择关联店铺'
            })
          }
        }
      })
    },
    handleToSellerList() {
      // this.dialogSellerVisible = false
      // this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: 'sellerList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'sellerList'
        }
      })
    },
    // 关联店铺详情
    handleShopDetail(row, column, cell, event) {
      if (column.property == 'fx_shop_name' && row.shop_name_list && row.shop_name_list.length > 1) {
        this.shop_name_list = row.shop_name_list
        this.$nextTick(() => {
          this.dialogShopVisible = true
        })
      }
    },
    // 添加店铺唯一标识
    shopAttrCode() {
      this.existShopArr = Array.from(new Set(this.sellerData.shop_list.slice(0).map((item) => {
        if (item[this.shop_name]) {
          return item[this.shop_name]
        }
      }).filter(Boolean)))
    },
    cellClass({ row, column, rowIndex, columnIndex }) {
      if (column.property == 'fx_shop_name') {
        return 'cp'
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    }
  }
}
</script>
<style scoped>
.nickName{
  display: inline-block;
  width: 330px;
  overflow: hidden;
  text-overflow:ellipsis;
  white-space: nowrap;
}
.detail{
  width: 250px;
  display: inline-block;
  color: var(--common_color);
  margin: 0 20px 5px 0;
  vertical-align: top;
}
.shopName{
  max-height: 600px;
  min-height: 400px;
  overflow: hidden;
  overflow-y: auto;
}
</style>
