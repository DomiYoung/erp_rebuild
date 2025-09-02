<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.hr_id" clearable filterable placeholder="昵称" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in hrList" :key="item.id" :label="item.nick_name" :value="item.id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_name" placeholder="产品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号查询" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.update_user_name" placeholder="更新人查询" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.release_time_from" type="date" placeholder="发布日期始" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.release_time_to" type="date" placeholder="发布日期末" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.send_time_from" type="date" placeholder="寄样日期始" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.send_time_to" type="date" placeholder="寄样日期末" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-alert title="请登记置换费用在300以下的广告合作" type="warning"/>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight + 'px'"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="昵称" width="160" sortable="custom" prop="hr_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.hr_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌" width="160" sortable="custom" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="SKU" width="160" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="样品名称" width="200" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" width="120" sortable="custom" prop="num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="寄样日期" width="160" sortable="custom" prop="send_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.send_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="最新发布日期" width="160" sortable="custom" prop="release_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.release_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发布平台" width="160" sortable="custom" align="center">
        <template slot-scope="scope">
          <span style="text-decoration: underline;color: rgb(66, 185, 131);cursor: pointer;" @click="handleReleInfo(scope.row)">查看发布信息</span>
        </template>
      </el-table-column>
      <el-table-column label="置换费用" width="120" sortable="custom" prop="replace_cost" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.replace_cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" min-width="160" sortable="custom" prop="remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单编号" min-width="160" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" min-width="100" sortable="custom" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" min-width="120" sortable="custom" prop="update_time" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.update_time === '0001-01-01T00:00:00'"> </span>
          <span v-else>{{ parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDeleteBtn(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-sort" @click.native="handleInOrder(activeTableRow)">
          <span>导入订单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增编辑 -->
    <el-dialog v-elDialogMarginTop="{marginTop:'30px'}" :title="titleName" :visible.sync="dialogFormVisible" :append-to-body="true" width="900PX">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="100px">
        <div style="border-bottom:1px solid #DCDFE6">
          <el-row style="margin-left:80px; color:#E6A23C;">
            （如红人不存在，请先在“红人基础信息”页面添加）
          </el-row>
          <span></span>
          <el-row class="mt-10">
            <el-col :span="12">
              <el-form-item label="红人昵称" prop="hr_id">
                <el-select v-trim v-model="formdata.hr_id" clearable filterable style="width:90%" placeholder="请选择昵称">
                  <el-option v-for="item in hrList" :key="item.id" :label="item.nick_name" :value="item.id"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="产品名称" prop="goods_no">
                <el-select v-trim v-model="formdata.goods_no" :remote-method="remoteMethod" :loading="loading" style="width:90%;" filterable remote reserve-keyword placeholder="请输入关键词">
                  <el-option v-for="item in options" :key="item.goods_no" :label="item.goods_name" :value="item.goods_no"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="样品类型" prop="sample_type">
                <el-select v-trim v-model="formdata.sample_type" clearable filterable style="width:90%" placeholder="选择昵称">
                  <el-option v-for="item in sampleList" :key="item.value" :label="item.label" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="寄样日期" prop="send_time">
                <el-date-picker v-trim v-model="formdata.send_time" type="date" placeholder="寄样日期" value-format="yyyy-MM-dd" class="filter-item" style="width:90%;"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="置换费用" prop="replace_cost">
                <el-input v-trim v-model="formdata.replace_cost" placeholder="置换费用" clearable filterable style="width:90%;" class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-trim :rows="3" v-model="formdata.remark" type="textarea" placeholder="备注" clearable filterable style="width:90%;" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div class="mt-10">
          <el-row>
            <el-col :span="3">
              <span>平台信息：</span>
            </el-col>
            <el-col :span="8">
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handlePlatForm">新增</el-button>
            </el-col>
          </el-row>
          <div style="height:300px;overflow:auto">
            <el-row v-for="(item,index) in all_platforms" :key="item.id" class="mt-10" style="border-bottom:1px solid #DCDFE6">
              <el-col :span="22">
                <el-form-item label="平台" prop="platform">
                  <el-select v-trim v-model="item.platform" clearable filterable style="width:80%" placeholder="选择平台">
                    <el-option v-for="item in platformList" :key="item.name" :label="item.name" :value="item.name"/>
                  </el-select>
                </el-form-item>
                <el-form-item label="平台链接" prop="platform_link">
                  <el-input v-trim v-model="item.platform_link" placeholder="平台链接" clearable filterable style="width:80%;" class="filter-item" />
                </el-form-item>
                <el-form-item label="发布日期" prop="release_time">
                  <el-date-picker v-trim v-model="item.release_time" type="date" placeholder="发布日期" value-format="yyyy-MM-dd" class="filter-item" style="width:80%;"/>
                </el-form-item>
                <el-form-item label="上传截图" prop="image_url">
                  <UploadFile id="logo" :files="item.image_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeCompact($event,item)"/>
                </el-form-item>
              </el-col>
              <el-col v-if="index != 0" :span="2">
                <el-button v-waves type="danger" class="filter-item" icon="el-icon-close" @click="handleDeletePlatforms(item)"/>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-form>
      <!-- 订单详情 -->
      <div v-if="titleId == 1" class="orderDetail">
        <el-table :data="listOrderDetail" :height="150" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
          <el-table-column label="商品编码" prop="goods_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" prop="num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="订单号" prop="trade_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.trade_no }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导入订单的模态框 -->
    <el-dialog v-elDialogMarginTop="{marginTop:'30px'}" :visible.sync="dialogFormVisibleImport" :append-to-body="true" title="导入订单" width="800px">
      <el-form ref="sendImport" :rules="rulesImport" :model="formdataImport" label-position="right" label-width="100px">
        <el-form-item label="订单号" prop="trade_no">
          <el-input v-trim v-model="formdataImport.trade_no" placeholder="请输入订单号" clearable filterable style="width:60%;" class="filter-item" @keyup.enter.native="handleSeleOrderImport" />
        </el-form-item>
      </el-form>
      <div style="margin-top:30px;">
        <p class="fw700">订单信息：</p>
        <el-table :data="listOrderImport" :height="350" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
          <el-table-column label="商品编码" prop="goods_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" prop="num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.num }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleImport = false">取消</el-button>
        <el-button type="primary" @click="handleImport">确认</el-button>
      </div>
    </el-dialog>
    <!-- 平台信息 -->
    <el-dialog v-elDialogMarginTop="{marginTop:'30px'}" :visible.sync="dialogFormVisiblePlatform" :append-to-body="true" title="平台信息" width="800px">
      <p>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddInfoPlat">新增平台信息</el-button>
      </p>
      <el-table :data="listInfoPlatform" :height="350" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label="发布平台" prop="platform" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.platform }}</span>
          </template>
        </el-table-column>
        <el-table-column label="平台链接" prop="platform_link" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.platform_link">
              <a :href="scope.row.platform_link" style="text-decoration:underline; color:blue;" target="_blank">点击查看</a>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="上传截图" prop="image_url" align="center">
          <template slot-scope="scope">
            <span v-if="scope.row.image_url" style="text-decoration:underline; color:blue;cursor:pointer" @click="handleLookPic(scope.row.image_url)">查看截图</span>
          </template>
        </el-table-column>
        <el-table-column label="发布日期" prop="release_time" align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.release_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisiblePlatform = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 平台信息新增 -->
    <el-dialog v-elDialogMarginTop="{marginTop:'30px'}" :visible.sync="dialogFormAddInfo" :append-to-body="true" title="新增" width="700px">
      <el-form ref="sendAddInfo" :model="formdataAddInfo" label-position="right" label-width="100px">
        <el-form-item label="平台" prop="platform">
          <el-select v-trim v-model="formdataAddInfo.platform" clearable filterable style="width:90%" placeholder="选择平台">
            <el-option v-for="item in platformList" :key="item.name" :label="item.name" :value="item.name"/>
          </el-select>
        </el-form-item>
        <el-form-item label="平台链接" prop="platform_link">
          <el-input v-trim v-model="formdataAddInfo.platform_link" placeholder="平台链接" clearable filterable style="width:90%;" class="filter-item" />
        </el-form-item>
        <el-form-item label="发布日期" prop="release_time">
          <el-date-picker v-trim v-model="formdataAddInfo.release_time" type="date" placeholder="发布日期" value-format="yyyy-MM-dd" class="filter-item" style="width:90%;"/>
        </el-form-item>
        <el-form-item label="上传截图" prop="image_url">
          <UploadFile id="logo" :files="formdataAddInfo.image_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormAddInfo = false">取消</el-button>
        <el-button type="primary" @click="handleSureInfo">确认</el-button>
      </div>
    </el-dialog>
    <!-- 查看截图 -->
    <el-dialog :visible.sync="dialogFormVisibleLook" :append-to-body="true" title="查看" width="700px">
      <div class="dia-content">
        <UploadFile :files="file_pathLook" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" :is-allow="false"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLook = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetAllHrInfo, // 查询条件昵称
  GetAdReplaceListByCondition, // 列表查询
  GetGoodsByName, // 商品名称模糊查询
  AddAdReplaceRecord, // 新增的确定
  EditAdReplaceRecord, // 编辑的确定
  GetAdReplaceDetailById, // 编辑回显的接口
  GetTradeInfoByTradeNo, // 根据订单号获取订单详情
  DelAdReplaceRecord, // 删除接口
  ImportTrade, // 订单导入
  EditAdReplacePlatform, // 新增平台信息
  GetReleasePlatformById // 查寻平台信息
} from '@/api/media'
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import elDialogMarginTop from '@/directive/el-dialogMarginTop'
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'AdvReplacement',
  components: { Pagination, Contextmenu, UploadFile },
  directives: {
    waves,
    elDialogMarginTop
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      // 产品模糊搜索
      options: [],
      listGoodsName: [],
      loading: false,
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      hrList: [], // 昵称
      brandList: [], // 品牌
      platformList: [], // 平台
      listOrderDetail: [], // 编辑订单详情展示
      listInfoPlatform: [], // 平台信息展示
      dialogFormVisiblePlatform: false,
      idCopyRow: null, // 记录行ID
      all_platforms: [
        {
          platform: '', // 平台
          platform_link: '', // 平台链接
          release_time: '', // 发布日期
          image_url: '', // 上传截图
          id: Date.now() + ''
        }
      ], // 所有平台list
      sampleList: [
        {
          value: 'pr box',
          label: 'pr box'
        },
        {
          value: 'free seeding',
          label: 'free seeding'
        }
      ], // 样品类型
      titleName: '', // 新增编辑名称
      titleId: null, // 区分新增编辑
      dialogFormVisible: false, // 新增编辑信息模态框
      formdata: {
        hr_id: '', // 昵称
        goods_no: '', // 产品名称
        sample_type: '', // 样品类型
        send_time: '', // 寄样日期
        replace_cost: '', // 置换费用
        remark: '' // 备注
      },
      rules: {
        goods_no: [
          { required: true, message: '请选择产品名称', trigger: 'blur' }
        ],
        hr_id: [{ required: true, message: '请选择昵称', trigger: 'change' }],
        sample_type: [
          { required: true, message: '请选择样品类型', trigger: 'change' }
        ],
        send_time: [
          { required: true, message: '请选择寄样日期', trigger: 'change' }
        ]
      },
      dialogFormVisibleImport: false, // 导入订单
      listOrderImport: [], // 导入订单list
      formdataImport: {
        trade_no: ''
      },
      rulesImport: {
        trade_no: [{ required: true, message: '请输入订单号', trigger: 'blur' }]
      },
      // 新增平台信息
      dialogFormAddInfo: false,
      formdataAddInfo: {
        platform: '', // 平台
        platform_link: '', // 平台链接
        release_time: '', // 发布日期
        image_url: '' // 上传截图
      },
      dialogFormVisibleLook: false,
      file_pathLook: ''
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },

  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      // 平台
      GetBaseDataByCodetype({ codetype: 'cele_plateform_code' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.platformList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetAllHrInfo().then(res => {
        if (res.data.res_status_code == 0) {
          this.hrList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBrandList().then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content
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
      GetAdReplaceListByCondition(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 产品
    changeFile(i) {
      this.formdataAddInfo.image_url = i
    },
    // 上传文件
    changeCompact(i, item) {
      this.all_platforms.forEach(a => {
        if (item == a) {
          this.$set(a, 'image_url', i)
        }
      })
    },
    // 新增
    handleAdd() {
      this.dialogFormVisible = true
      this.titleName = '新增'
      this.titleId = 0
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        this.all_platforms = [
          {
            platform: '', // 平台
            platform_link: '', // 平台链接
            release_time: '', // 发布日期
            image_url: '', // 上传截图
            id: Date.now() + ''
          }
        ]
        this.options = []
      })
    },
    // 编辑按钮
    handleEditBtn(row) {
      this.dialogFormVisible = true
      this.titleName = '编辑'
      this.titleId = 1
      this.idCopyRow = row.id
      this.options = []
      this.$nextTick(() => {
        this.$refs['send'].resetFields()
        GetAdReplaceDetailById({
          id: row.id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const resData = res.data.res_content
            this.all_platforms =
              resData.all_platforms.length <= 0
                ? [
                  {
                    platform: '', // 平台
                    platform_link: '', // 平台链接
                    release_time: '', // 发布日期
                    image_url: '', // 上传截图
                    id: Date.now() + ''
                  }
                ]
                : resData.all_platforms
            this.listOrderDetail = resData.all_goods
            this.formdata.hr_id = resData.hr_id // 昵称
            this.formdata.sample_type = resData.sample_type // 样品类型
            this.formdata.send_time = resData.send_time // 寄样日期
            this.formdata.replace_cost = resData.replace_cost // 置换费用
            this.formdata.remark = resData.remark // 备注
            GetGoodsByName({
              goods_name: resData.goods_no
            }).then(res => {
              if (res.data.res_status_code == 0) {
                res.data.res_content.forEach(a => {
                  const obj = {}
                  obj.goods_no = a.goods_no
                  obj.goods_name = a.goods_name
                  this.options.push(obj)
                })
                this.formdata.goods_no = resData.goods_no // 产品名称
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 新增和编辑确认按钮
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          if (this.titleId == 0) {
            this.handleAddSureCommon()
          } else {
            this.handleEditSureCommon()
          }
        } else {
          return false
        }
      })
    },
    // 新增确定方法
    handleAddSureCommon() {
      AddAdReplaceRecord({
        ...this.formdata,
        all_platforms: this.all_platforms,
        outer_id: 0
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getList()
          this.dialogFormVisible = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 编辑确认方法
    handleEditSureCommon() {
      EditAdReplaceRecord({
        ...this.formdata,
        all_platforms: this.all_platforms,
        outer_id: this.idCopyRow
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.getList()
          this.dialogFormVisible = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 新增平台信息
    handlePlatForm() {
      this.all_platforms.push({
        platform: '', // 平台
        platform_link: '', // 平台链接
        release_time: '', // 发布日期
        image_url: '', // 上传截图
        id: Date.now() + ''
      })
    },
    // 删除平台信息
    handleDeletePlatforms(item) {
      var index = this.all_platforms.indexOf(item)
      if (index !== -1) {
        this.all_platforms.splice(index, 1)
      }
    },
    // 导入按钮
    handleInOrder(row) {
      this.dialogFormVisibleImport = true
      this.idCopyRow = row.id
      this.$nextTick(() => {
        this.$refs['sendImport'].resetFields()
        this.listOrderImport = []
      })
    },
    // 根据订单号查询相应的产品
    handleSeleOrderImport() {
      GetTradeInfoByTradeNo({
        trade_no: this.formdataImport.trade_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.listOrderImport = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导入订单确定接口
    handleImport() {
      ImportTrade({
        id: this.idCopyRow,
        trade_no: this.formdataImport.trade_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '导入成功！'
          })
          this.getList()
          this.dialogFormVisibleImport = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 删除的按钮
    handleDeleteBtn(row) {
      this.$confirm(`确定删除该条信息吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DelAdReplaceRecord({
            id: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.getList()
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 点击发布信息
    handleReleInfo(row) {
      this.dialogFormVisiblePlatform = true
      this.idCopyRow = row.id
      this.$nextTick(() => {
        this.handlePlatformById()
      })
    },
    // 根据id获取平台信息列表
    handlePlatformById() {
      GetReleasePlatformById({
        id: this.idCopyRow
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.listInfoPlatform = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 新增平台信息
    handleAddInfoPlat() {
      this.dialogFormAddInfo = true
      this.$nextTick(() => {
        this.$refs['sendAddInfo'].resetFields()
      })
    },
    // 平台信息新增确认接口
    handleSureInfo() {
      EditAdReplacePlatform({
        ...this.formdataAddInfo,
        outer_id: this.idCopyRow
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.handlePlatformById()
          this.getList()
          this.dialogFormAddInfo = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 查看截图
    handleLookPic(fileUrl) {
      this.dialogFormVisibleLook = true
      this.file_pathLook = fileUrl
    },
    // 产品名称模糊搜索
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        GetGoodsByName({
          goods_name: query
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.loading = false
            this.listGoodsName = res.data.res_content
            this.options = this.listGoodsName
            //  .filter(item => {
            //     return item.goods_name.toLowerCase()
            //         .indexOf(query.toLowerCase()) > -1;
            //  });
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.options = []
      }
    },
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

<style scoped>
.mt-10 {
  margin-top: 10px;
}
.fw700 {
  font-weight: 700;
}
</style>
