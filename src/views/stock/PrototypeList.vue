<!--coco oak 不同-->
<template>
  <div class="app-container">
    <div class="filter-container searchButton">
      <div>
        <el-select v-model="listQuery.warehouse_no" :disabled="goodsNoList.length>0" placeholder="请选择仓库" class="filter-item wth_200" @change="handleFilter">
          <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
        </el-select>
        <el-select v-model="listQuery.brand_code" :remote-method="remoteMethod" remote placeholder="请选择品牌" filterable clearable class="filter-item wth_200" @change="changeBrandCode">
          <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
        </el-select>
        <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
        <el-button v-waves class="filter-item primary-btn" type="primary " icon="el-icon-search" @click="handleFilter"/>
      </div>
      <div>
        <el-badge :value="goodsList.length" :hidden="goodsList.length>0?false:true" class="item">
          <el-button v-waves :disabled="!goodsList.length" round class="filter-item primary-btn" type="primary" icon="el-icon-goods" @click="handleCreate">下单</el-button>
        </el-badge>
        <el-button v-waves v-if="!is_external" :loading="exportLoading" round class="filter-item hasIcon-btn" type="default" icon="el-icon-download" @click="handleExport">导出</el-button>
        <el-button v-waves class="filter-item hasIcon-btn" type="default" round icon="el-icon-upload2" @click="handleUpload">
          导入
        </el-button>
      </div>

    </div>
    <el-alert :title="sample_tips" style="margin:0 0 20px 0" type="warning" show-icon/>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="商品编码" width="100" sortable="custom" prop="goods_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="500" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span style="font-size:11px">{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通商品编码" width="150" sortable="custom" prop="wdt_spec_no" align="left"/>
      <el-table-column label="条形码" sortable="custom" prop="barcode" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" width="120" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓库存" sortable="custom" width="150" prop="avaliable_num" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="在途库存" sortable="custom" width="150" prop="purchase_num" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_num }}</span>
          <span v-if="scope.row.purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">预计到货日期:{{ scope.row.expect_arrive_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="含税价" prop="tax_price" width="150" align="right">
        <template slot-scope="scope">
          <span>￥{{ scope.row.tax_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="价格" sortable="custom" width="150" prop="price" align="right">
        <template slot-scope="scope">
          <span>￥{{ scope.row.price }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-plus" @click.native="handleAdd(activeTableRow)">
          <span>加入订单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <UploadTemplate ref="uploadTemplate" :max-files="1" template-code="ypOrderGoods_import" @submitFile="submitFile"/>
    <!-- 导入成功后 提示 -->
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <!-- <div>
        <div>成功导入[X]单</div>
        <div v-show="failList.length>0" style="margin-top:10px">以下行订单寄样重复，导入失败:</div>
        <span v-for="(item,index) in failList" :key="index" class="detail">{{item}}</span>
      </div> -->
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div v-if="noSaleGoodsList.length>0">
        <p>
          <span>涉及非卖品：</span>
        </p>
        <el-table
          :data="noSaleGoodsList"
          header-cell-class-name="headerstyle2"
          class="tableStyle2"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%"
          height="500px">
          <el-table-column
            prop="wdt_spec_no"
            label="商品编码"
            width="80"/>
          <el-table-column
            prop="goods_name"
            label="商品名称"
          />
        </el-table>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>

    </el-dialog>
    <!--  flex_between_start -->
    <el-dialog v-if="dialogDetaiRepeatlVisible" :visible.sync="dialogDetaiRepeatlVisible" :close-on-click-modal="false" :append-to-body="true" title="提示" width="600px" top="2vh">
      <div class="tipsContainer flex_start_center filter-item">
        <div><i class="el-icon-warning" style="font-size:28px;" ></i></div>
        <div>
          <p class="explain bold">寄样商品重复</p>
          <p class="fz-s">以下商品寄样重复</p>
        </div>
      </div>
      <div style="margin: 10px 0">
        <span v-for="( temp, tempIndex ) in rowlist" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
      </div>
      <el-table :data="repeatProductList" header-cell-class-name="headerstyle2" class="tableStyle2" border fit stripe highlight-current-row style="width: 100%" height="500px">
        <el-table-column
          type="index"
          width="40"/>
        <el-table-column
          prop="goods_no"
          label="商品编码"
          width="80"/>
        <el-table-column
          prop="goods_name"
          label="商品名称"
        />
      </el-table>
      <div slot="footer" class="dialog-footer" >
        <el-button @click="dialogDetaiRepeatlVisible = false">取消</el-button>
        <el-button type="primary" @click="viewOrder">查看订单</el-button>
        <el-button :loading="filterLoading" :disabled="goodsList.length === repeatProductList.length " type="primary" @click="submitApply(1)">剔除重复并下单</el-button>
        <el-button :loading="continueLoading" type="primary" @click="submitApply(2)">继续下单</el-button>
      </div>
    </el-dialog>
    <Recombination
      ref="RecombinationRepeat"
      :icon-flag="false"
      top="2vh"
      width="1300"
      height="620"
      title="寄样重复订单明细"
      @handleBeforeClose="handleClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <RepeatYpOrderDetailList
            v-if="recombinationRepeatDialogVisible"
            :is-custom="true"
            :obj-data="repeatDetailData"
            @handleCloseRepeat="handleCloseRepeat" />
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import {
  GetBigWareHourseProductForSampleOrder,
  GetBigWareHourseList,
  ExportBigWareHourseProductForSampleOrder,
  ImportGoodsSampleOrder
} from '@/api/stock'
import {
  GetBrandList, GetBaseDataByCondition
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import CreateYpOrder from './CreateYpOrder'
import UploadTemplate from '@/components/UploadTemplate'
import RepeatYpOrderDetailList from './components/RepeatYpOrderDetailList.vue'
import Recombination from '@/components/Recombination'
import _ from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { deepClone } from '@/utils/index'

export default {
  name: 'PrototypeList',
  components: { Pagination, Contextmenu, UploadFile,
    CreateYpOrder, UploadTemplate, RepeatYpOrderDetailList, Recombination },
  directives: { waves },
  mixins: [resizableTableMixin],
  provide() {
    return {
      getGoodsList: () => this.goodsList,
      getGoodsNoList: () => this.goodsNoList
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      sessionData: {
        routeName: this.$route.name,
        saveListQuery: {},
        saveRometeListQuery: {}
      },
      brand_name: '',
      listQuery: {
        page_size: 100,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: '1',
        warehouse_no: '007',
        is_oak_user: '1'
      }, // 搜索条件
      list: [],
      warehouseList: [],
      goodsList: [], // 调拨单里的商品
      goodsNoList: [],
      dialogUploadVisible: false,
      formdata2: { file_url: '' },
      exampleFile:
        process.env.BASE_Download_API + 'Templates/样品下单模板.xlsx',
      disableFlag: false,
      brandList: [],
      shopList: [],
      is_external: true, // 是否外部员工
      url:
        process.env.BASE_CDN_API + '/erpapi/Uploads/20200327/bc640bf5c3847a050f4d646902e2614_e654b5a7-8f4b-4f5a-93f1-15374fde8011.png',
      modular_key: 'goods_sample_trade_apply',
      uploadFormdata: {
        path: ''
      },
      exportLoading: false,
      failList: [],
      sample_tips: '',
      dialogDetailVisible: false, // 黑名单弹窗
      repeatProductList: [], // 重复商品列表
      recombinationRepeatDialogVisible: false,
      repeatDetailData: {},
      continueLoading: false, //
      filterLoading: false, //
      createLoading: false, //
      file_path: '',
      dialogDetaiRepeatlVisible: false,
      noSaleGoodsList: [] // 非卖品
      // repeatlist: []
    }
  },
  computed: {
    uploadrules1: function() {
      const rules = {
        file_url: [
          {
            required: true,
            trigger: 'blur',
            message: '请选择上传文件'
          }
        ]
      }
      return rules
    }
  },
  created() {
    this.sessionData = JSON.parse(sessionStorage.getItem(this.$route.name))
    if (this.sessionData) {
      const { saveListQuery, saveRometeListQuery: { brand_name }} = this.sessionData
      this.$set(this, 'listQuery', deepClone(saveListQuery))
      this.$set(this, 'brand_name', brand_name)
      this.remoteMethod(this.brand_name)
    }
    // 获取信息
    this.getInfo()
    const userinfo = this.$store.getters.userinfo
    if (userinfo.is_external) {
      this.is_external = true
    } else {
      this.is_external = false
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    deepClone,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList() {
      this.sessionData = {
        saveListQuery: deepClone(this.listQuery),
        saveRometeListQuery: {
          brand_name: this.brand_name
        }
      }
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      this.listLoading = true
      GetBigWareHourseProductForSampleOrder(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.list = []
          this.total = 0
          this.$message({
            type: 'info',
            message: response.data.res_message
          })
        }
      })
    },

    getInfo() {
      GetBigWareHourseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
          if (response.data.res_content.length > 0 && !this.sessionData) {
            this.$set(this.listQuery, 'warehouse_no', '007')
          }
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseDataByCondition({ code_type: 'sample_tips' }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content && response.data.res_content.length > 0) {
            this.sample_tips = response.data.res_content[0].memo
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
     * @description: 自定义排序
     * @param {*} data
     * @return {*}
     */
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }

      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
     * @description: 加入下单
     * @param {*} item
     * @return {*}
     */
    handleAdd(item) {
      var List = this.goodsList
      var NoList = this.goodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        item.num = 1
        List.push(item)
        NoList.push(item.goods_no)
        this.goodsList = List
        this.goodsNoList = NoList
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入'
        })
      }
    },
    /**
     * @description: 下单
     * @param {*}
     * @return {*}
     */
    handleCreate() {
      sessionStorage.setItem('yp_goodsList', '')
      sessionStorage.setItem('yp_goodsList', JSON.stringify(this.goodsList))
      this.$router.push({
        path: 'createYpOrder',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          warehouse_no: this.listQuery.warehouse_no, //
          backUrl: 'prototypeList'
        }
      })
    },
    handleExport() {
      this.exportLoading = true
      ExportBigWareHourseProductForSampleOrder(this.listQuery).then(
        response => {
          this.exportLoading = false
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
    changeFile(i) {
      this.formdata2.file_url = i
    },
    handleUpload() {
      this.uploadFormdata.path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    submitFile(path) {
      this.file_path = ''
      this.file_path = path
      ImportGoodsSampleOrder({ modular_key: this.modular_key, file_path: path, save_type: 0 }).then(
        res => {
          if (res.data.res_status_code == 0) {
            const { res_content } = res.data
            if (res_content) {
              this.failList = res_content.errorlist || []
              this.repeatProductList = res_content.repeatlist || []
              this.rowlist = res_content.row_list || []
              this.noSaleGoodsList = res_content.goods_list || []
              if (this.failList && this.failList.length > 0) {
                this.dialogDetailVisible = true
              }
              if (this.repeatProductList && this.repeatProductList.length > 0) {
                this.dialogDetaiRepeatlVisible = true
              }
              if (this.noSaleGoodsList && this.noSaleGoodsList.length > 0) {
                this.dialogDetailVisible = true
              }
            } else {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
            }

            this.$refs.uploadTemplate.handleClose()

            this.handleFilter()
          } else if (res.data.res_status_code == 52000) {

          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 0,
              showClose: true
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      )
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.detailData = {}
      this.$refs.Recombination.handleClose()
      this.recombinationDialogVisible = false
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseRepeat(val) {
      this.repeatDetailData = {}
      this.$refs.RecombinationRepeat.handleClose()
      this.recombinationRepeatDialogVisible = false
    },
    /**
     * @description: 取消按钮弹框关闭模态框
     * @param {type}
     * @return {type}
     */
    handleClose(val) {
      this.detailData = {}
      this.recombinationDialogVisible = false
    },
    /**
     * @description:剔除后下单
     * @param {*} type
     * @return {*}
     */
    submitApply(type) {
      type === 1 && (this.filterLoading = true)
      type === 2 && (this.continueLoading = true)
      ImportGoodsSampleOrder({ modular_key: this.modular_key, file_path: this.file_path, save_type: type }).then(
        res => {
          this.filterLoading = false
          this.continueLoading = false
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.dialogDetaiRepeatlVisible = false
            this.handleCloseRepeat()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message || '操作失败',
              duration: 0,
              showClose: true
            })
          }
        })
    },
    viewOrder() {
      this.recombinationRepeatDialogVisible = true
      this.$refs.RecombinationRepeat.handleOpenDialog()
      this.repeatDetailData = Object.assign({}, {
        modular_key: this.modular_key,
        file_path: this.file_path,
        save_type: 0
      })
    },

    changeBrandCode(val) {
      let brand_name = ''
      if (val) {
        brand_name = this.brandList.filter(el => el.brand_code === val)[0].brand_name
      }
      this.$set(this, 'brand_name', brand_name)
    },

    remoteMethod(brand_name) {
      if (brand_name) {
        this.getBrandList(brand_name)
      } else {
        this.brandList = []
      }
    },

    getBrandList: _.debounce(async function(brand_name) {
      try {
        const res = await GetBrandList({
          brand_name
        })
        if (+res.data.res_status_code === 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500)
  }
}
</script>
<style scoped style lang="scss">
  .el-radio + .el-radio {
    margin: 0 0 10px 0;
  }
  .el-radio {
    margin: 0 0 10px 0;
  }
  .errorMessageList {
    /deep/.el-dialog__body {
      height: 350px;
      overflow: auto;
    }
  }
</style>

