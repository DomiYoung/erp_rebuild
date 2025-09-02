<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-row class="flex_search">
        <el-col :span="20" >
          <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
            <div slot="searchHeader">
              <el-select
                v-model="listQuery.wdt_brand_id"
                filterable
                clearable
                placeholder="品牌名称"
                style="width: 150px;"
                class="filter-item"
              >
                <el-option v-for="item in baseInfo.OutCagrgoWdtBrandID" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
              <el-select
                v-model="listQuery.is_show"
                filterable
                style="width: 150px;"
                class="filter-item"
              >
                <el-option v-for="item in baseInfo.erp_out_cargo_is_show" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </div>
            <div slot="searchButton">
              <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
              <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
            </div>
            <div slot="searchList" class="filter-container"></div>
          </AdvancedSearch>

        </el-col>
        <el-col :span="4">
          <div class="filter-item">
            <el-button v-waves round @click="handleUpdate()">更新</el-button>
            <span class="time_size" >最近更新时间:{{ parseTime(EndUpdateTime,"{y}-{m}-{d} {h}:{i}:{s}") }}</span>
          </div>
        </el-col>
      </el-row>

      <CommonTable
        ref="table"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        :height="tableHeight + 'px'"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="wdt_goods_no" slot-scope="slotProps">
          <span>{{ slotProps.row.wdt_goods_no }}</span>
          <el-tooltip v-if="slotProps.row.is_not_set_main_packing_material" class="item" effect="dark" content="请尽快设置主包材，否则影响出货表数据统计" placement="top-start">
            <i class="el-icon-warning warning"></i>
          </el-tooltip>
        </template>
      </Commontable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleProductCycle(activeTableRow)" >
            <span>编辑成品周期</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleGoodsRemark(activeTableRow)" >
            <span>编辑商品备注</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleMaterialRemark(activeTableRow)" >
            <span>编辑包材备注</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleMainPackaging(activeTableRow)" >
            <span>查看主包材</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-edit" loading @click.native="handleToggleOutCargoIsShow(activeTableRow)" >
            <span>{{ activeTableRow.is_show? '移出该商品':'恢复该商品' }}</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(activeTableRow)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>

      <!-- 编辑成品周期 -->
      <el-dialog :visible.sync="dialogProductCycleVisible" :append-to-body="true" :close-on-click-modal="false" title="编辑成品周期" width="600px">
        <el-form ref="ProductCycleData" :model="ProductCycleData" :rules="ProductCycleRules" label-position="right" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="物料订货周期" prop="material_order_cycle">
                <el-input v-trim v-model="ProductCycleData.material_order_cycle" placeholder="请输入" clearable filterable ><template slot="append">天</template></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="现货生产周期" prop="production_cycle">
                <el-input v-trim v-model="ProductCycleData.production_cycle" placeholder="请输入" clearable filterable ><template slot="append">天</template></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="物流运输周期" prop="haul_cycle">
                <el-input v-trim v-model="ProductCycleData.haul_cycle" placeholder="请输入" clearable filterable ><template slot="append">天</template></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="成品起订量" prop="finished_product_num">
                <el-input v-trim v-model="ProductCycleData.finished_product_num" placeholder="请输入" clearable filterable ><template slot="append">件</template></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogProductCycleVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmitProductCycle()">确定</el-button>
        </div>
      </el-dialog>

      <!-- 编辑商品备注 -->
      <el-dialog :visible.sync="dialogGoodsRemarkVisible" :append-to-body="true" :close-on-click-modal="false" title="编辑商品备注" width="600px">
        <el-form ref="GoodsRemarkData" :model="GoodsRemarkData" :rules="GoodsRemarkRules" label-position="right" >
          <el-row>
            <el-col :span="24">
              <el-form-item prop="goods_remark">
                <el-input v-trim v-model="GoodsRemarkData.goods_remark" :rows="5" type="textarea" placeholder="请输入" clearable filterable />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogGoodsRemarkVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmitGoodsRemark()">确定</el-button>
        </div>
      </el-dialog>

      <!-- 包材备注 -->
      <el-dialog :visible.sync="dialogMaterialRemarksVisible" :append-to-body="true" :close-on-click-modal="false" title="包材备注" width="900px">
        <el-button type="primary" @click="handleAdd(activeTableRow)">添加</el-button>
        <el-table
          v-loading="MaterialLoading"
          id="goodDetail"
          ref="table"
          :key="999"
          :data="MaterialList"
          class="tableStyle2 pad_5"
          border
          fit
          stripe
          highlight-current-row
          header-cell-class-name="headerstyle2"
          height="500"
          row-key="id"
        >
          <el-table-column label="序号" align="center" width="50" prop="index" type="index"/>
          <el-table-column label="创建人" align="left" width="150" prop="create_user_name"/>
          <el-table-column label="来源" align="left" width="150" prop="source_code"/>
          <el-table-column label="备注内容" align="left" prop="remark" />
          <el-table-column label="创建时间" align="left" prop="create_time">
            <template slot-scope="scope">
              {{ parseTime(scope.row.create_time,"{y}-{m}-{d}") }}
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" >
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="totalMaterial>0" :total="totalMaterial" :small="true" :page.sync="MaterialListQuery.page_no" :limit.sync="MaterialListQuery.page_size" @pagination="getMaterialList" />
        <div slot="footer" class="dialog-footer"></div>
      </el-dialog>

      <!-- 添加包材备注 -->
      <el-dialog :visible.sync="dialogAddMaterialRemarkVisible" :append-to-body="true" :close-on-click-modal="false" title="添加包材备注" width="600px">
        <el-form ref="AddMaterialRemarkData" :model="AddMaterialRemarkData" :rules="AddMaterialRemarkRules" label-position="right" >
          <el-row>
            <el-col :span="24">
              <el-form-item prop="remark">
                <el-input v-trim v-model="AddMaterialRemarkData.remark" :rows="5" type="textarea" placeholder="请输入备注内容" clearable filterable />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogAddMaterialRemarkVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmitAddMaterialRemark()">确定</el-button>
        </div>
      </el-dialog>
    </div>
    <MaterialScience ref="MaterialScience" :oak-spec="oakSpec"/>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Pagination from '@/components/Pagination'
import MaterialScience from '@/components/MaterialScience'
import {
  EditOutCargoCycle, // 编辑出货单周期
  EditOutCargoRemark, // 编辑商品备注
  DelErpProductionRemark, // 删除包材备注
  AddErpProductionRemark, // 添加包材备注
  GetAutoOutCargoChangeTime, // 获取最后更新时间
  AutoChangeOutCargo, // 出货单数据更新
  ToggleOutCargoIsShow // 移出/恢复商品
} from '@/api/shippingList'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import { exportBlob, deepClone, parseTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ShippingList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log,
    Pagination,
    MaterialScience
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        is_show: '1'
      },
      oakSpec: {},
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      logData: {},
      isCustom: true,
      baseInfo: {},
      dialogProductCycleVisible: false,
      ProductCycleData: {},
      dialogGoodsRemarkVisible: false,
      GoodsRemarkData: {},
      dialogMaterialRemarksVisible: false,
      MaterialList: [],
      MaterialLoading: false,
      MaterialListQuery: {
        page_size: 50,
        page_no: 1
      },
      totalMaterial: 0,
      dialogAddMaterialRemarkVisible: false,
      AddMaterialRemarkData: {},
      exportFlag: false,
      EndUpdateTime: '',
      ProductCycleRules: {
        material_order_cycle: [{
          required: true,
          message: '请输入订货周期',
          trigger: 'blur'
        },
        {
          pattern: /^[1-9]+[0-9]*$/,
          message: '请输入正整数',
          trigger: 'blur'
        }
        ],
        production_cycle: [{
          required: true,
          message: '请输入现货生产周期',
          trigger: 'blur'
        },
        {
          pattern: /^[1-9]+[0-9]*$/,
          message: '请输入正整数',
          trigger: 'blur'
        }],
        haul_cycle: [{
          required: true,
          message: '请输入物流运输周期',
          trigger: 'blur'
        }, {
          pattern: /^[1-9]+[0-9]*$/,
          message: '请输入正整数',
          trigger: 'blur'
        }],
        finished_product_num: [{
          required: true,
          message: '请输入成品起订量',
          trigger: 'blur'
        }, {
          pattern: /^[1-9]+[0-9]*$/,
          message: '请输入正整数',
          trigger: 'blur'
        }]
      },

      GoodsRemarkRules: {
        goods_remark: [{
          required: true,
          message: '请输入商品备注',
          trigger: 'blur'
        }

        ]
      },

      AddMaterialRemarkRules: {
        remark: [{
          required: true,
          message: '请输入备注内容',
          trigger: 'blur'
        }

        ]
      }

    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.getEndUpdateTime() // 获取最后更新时间
    this.handleFilter()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {
    // 方法
    exportBlob,
    deepClone,
    parseTime,

    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'OutCargo',
        queryName: 'GetOutCargoPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      this.listLoading = true
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 修改编辑成品周期
     * @param {*} row
     * @return {*}
     */
    handleProductCycle(activeTableRow) {
      this.dialogProductCycleVisible = true
      this.ProductCycleData = deepClone(activeTableRow)
      this.$nextTick(() => {
        this.$refs['ProductCycleData'].clearValidate()
      })
    },

    /**
     * @description: 成品周期确定
     * @return {*}
     */
    handleSubmitProductCycle() {
      this.$refs['ProductCycleData'].validate((valid) => {
        if (valid) {
          this.loading = true
          EditOutCargoCycle(this.ProductCycleData).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogProductCycleVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 编辑商品备注
     * @param {*} row
     * @return {*}
     */
    handleGoodsRemark(activeTableRow) {
      this.dialogGoodsRemarkVisible = true
      this.GoodsRemarkData = deepClone(activeTableRow)
      this.$nextTick(() => {
        this.$refs['GoodsRemarkData'].clearValidate()
      })
    },

    /**
     * @description: 商品备注确定
     * @return {*}
     */
    handleSubmitGoodsRemark() {
      this.$refs['GoodsRemarkData'].validate((valid) => {
        if (valid) {
          this.loading = true
          EditOutCargoRemark(this.GoodsRemarkData).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogGoodsRemarkVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 右键包材备注
     * @param {*} row
     * @return {*}
     */
    handleMaterialRemark(activeTableRow) {
      this.dialogMaterialRemarksVisible = true
      this.MaterialListQuery.master_id = activeTableRow.id
      this.getMaterialList()
    },
    /**
     * @description: 右键主包材
     * @param {*} row
     * @return {*}
     */
    handleMainPackaging(activeTableRow) {
      // 拿到主包材数据
      // 获取主包材数量
      console.log('activeTableRow', activeTableRow.wdt_goods_no)
      this.oakSpec = activeTableRow
      this.$refs.MaterialScience.openDialog()
      setTimeout(() => {
        this.$refs.MaterialScience.getList()
      }, 100)
    },
    /**
        * @description: 查询包材备注
        * @return {*}
        */
    getMaterialList() {
      this.MaterialLoading = true
      const { page_size, page_no, ...Query } = this.MaterialListQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'OutCargo',
        queryName: 'GetProductionRemarkPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.MaterialLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.MaterialList = list
          this.totalMaterial = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
        * @description: 删除备注
        * @return {*}
        */
    handleDelete(row) {
      this.$confirm('确认删除该备注内容？?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DelErpProductionRemark({ id: row.id }).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getMaterialList()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },

    /**
     * @description: 添加包材备注
     * @return {*}
     */
    handleAdd(activeTableRow) {
      this.AddMaterialRemarkData.master_id = activeTableRow.id
      this.$set(this.AddMaterialRemarkData, 'remark', '')
      this.dialogAddMaterialRemarkVisible = true
    },

    /**
     * @description: 添加包材备注确定
     * @return {*}
     */
    handleSubmitAddMaterialRemark() {
      this.$refs['AddMaterialRemarkData'].validate((valid) => {
        if (valid) {
          this.loading = true
          AddErpProductionRemark(this.AddMaterialRemarkData).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogAddMaterialRemarkVisible = false
              this.getMaterialList()
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      GetBaseData({ codetypes: 'OutCagrgoWdtBrandID,erp_out_cargo_is_show' }).then(response => {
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
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 操作日志
     * @param {*}
     * @return {*}
     */

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'erp_out_cargo_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'OutCargo',
        queryName: 'GetOutCargoPageList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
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
    },

    /**
      * @description: 获取最后更新时间
      * @return {*}
      */
    getEndUpdateTime() {
      GetAutoOutCargoChangeTime().then(res => {
        if (res.data.res_status_code === '0') {
          this.EndUpdateTime = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
        * @description: 更新
        * @return {*}
        */
    handleUpdate() {
      AutoChangeOutCargo().then(res => {
        if (res.data.res_status_code === '0') {
          // this.EndUpdateTime = res.data.res_content
          this.$message.success(res.data.res_message)
          this.getEndUpdateTime()
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    handleToggleOutCargoIsShow(row) {
      const title = row.is_show ? '移出该商品' : '恢复该商品'
      const tipMsg = row.is_show ? '移除该商品后，则列表默认不再显示该商品数据，是否确认操作？' : '恢复该商品后，则列表默认显示该商品数据，是否确认操作？'
      this.$confirm(`${tipMsg}`, `${title}`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            ToggleOutCargoIsShow({
              id: row.id
            }).then(res => {
              done()
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '操作成功!'
                })
                this.handleFilter()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }

  }
}
</script>
<style scoped lang="scss">
.flex_search{
  display: flex;
  justify-content: space-between;
}
.time_size{
  font-size: 12px
}
.pad_5{
  margin-top:5px
}
.icon {
  color: red;
}
.warning {
  margin-top:5px;
  margin-left: 5px;
}
</style>
