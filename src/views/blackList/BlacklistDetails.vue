<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim v-model="form.brand_name"
            class="filter-item"
            style="width: 150px"
            placeholder="品牌名称"
            filterable
            clearable
            @keyup.enter.native="handleFilter"
          >
            <el-option v-for="item in brandArr" :key="item.value" :label="item.brand_name" :value="item.brand_name" />
          </el-select>
          <el-input
            v-trim v-model="form.bl_shop_name"
            placeholder="店铺名称"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="form.goods_no"
            placeholder="商品编码"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="form.bl_customer_subject"
            placeholder="客户主体"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="form.bl_customer_net_name"
            placeholder="客户网名"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim v-model="form.blacklist_no"
            placeholder="黑名单编码"
            class="filter-item"
            clearable
            filterable
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim v-model="form.bl_audit_status"
            class="filter-item"
            style="width: 120px"
            placeholder="状态"
            filterable
            clearable
            @keyup.enter.native="handleFilter"
          >
            <el-option v-for="item in bl_audit_statusArr" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="form" :model="form" label-position="right" label-width="100px">
            <div class="row">
              <el-form-item label="店铺维度" prop="currency_code">
                <el-select
                  v-trim v-model="form.blacklist_type"
                  class="filter-item"
                  style="width: 320px"
                  placeholder="请选择店铺维度"
                  filterable
                  clearable
                  @keyup.enter.native="handleFilter"
                >
                  <el-option v-for="item in blacklist_typeArr" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="品牌/商品维度" prop="currency_code">
                <el-select
                  v-trim v-model="form.brand_product_dimension"
                  class="filter-item"
                  style="width: 320px"
                  placeholder="请选择品牌/商品维度"
                  filterable
                  clearable
                  @keyup.enter.native="handleFilter"
                >
                  <el-option v-for="item in brand_product_dimensionArr" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </div>
            <div class="row">
              <el-form-item label="旺旺ID" prop="bl_wwid">
                <el-input
                  v-trim v-model="form.bl_wwid"
                  class="filter-item"
                  placeholder="旺旺ID"
                  clearable
                  filterable
                  style="width: 320px"
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
              <el-form-item label="收货电话" prop="bl_customer_mobile">
                <el-input
                  v-trim v-model="form.bl_customer_mobile"
                  class="filter-item"
                  placeholder="收货电话"
                  clearable
                  filterable
                  style="width: 320px"
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
            </div>
            <div class="row">
              <el-form-item label="店铺链接" prop="bl_shop_link">
                <el-input
                  v-trim v-model="form.bl_shop_link"
                  class="filter-item"
                  placeholder="请输入完整店铺链接"
                  clearable
                  filterable
                  style="width: 780px"
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
            </div>
            <div class="row">
              <el-form-item label="收货地址" prop="bl_receiving_address">
                <el-input
                  v-trim v-model="form.bl_receiving_address"
                  class="filter-item"
                  placeholder="收货地址"
                  clearable
                  filterable
                  style="width: 780px"
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
            </div>
            <div class="row">
              <el-form-item label="理由说明" prop="blacklist_reason">
                <el-input
                  v-trim v-model="form.blacklist_reason"
                  class="filter-item"
                  placeholder="理由说明"
                  clearable
                  filterable
                  style="width: 780px"
                  @keyup.enter.native="handleFilter"
                />
              </el-form-item>
            </div>
          </el-form>
        </div>
        <div slot="searchButton" style="margin-left: 10px">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          <el-button v-waves :loading="excelFlag" class="filter-item" type="primary" icon="el-icon-download" @click="exportExcel()">导 出</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格部分 -->
    <CommonTable
      :list="list"
      :list-query="form"
      :field-conf="field_conf"
      :total="total"
      :select-init="selectInit"
      :list-loading="listLoading"
      style="padding-top: 10px"
      height="72vh"
      header-cell-class-name="headerstyle"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <!-- 黑名单编码 -->
      <template slot="blacklist_no" slot-scope="scope">
        <a style="color: blue" @click="see_code(scope.row)">{{ scope.row.blacklist_no }}</a>
      </template>

      <!-- 店铺名称/客户主体/店铺网名/收货电话/收货地址/旺旺ID/店铺链接 -->
      <!-- 根据店铺维度字段区分 -->
      <template slot="bl_shop_name" slot-scope="scope">
        <span v-if="scope.row.blacklist_type === 0">{{ scope.row.bl_shop_name }}</span>
        <span v-if="scope.row.blacklist_type === 1">{{ scope.row.bl_customer_subject }}</span>
        <span v-if="scope.row.blacklist_type === 2">{{ scope.row.bl_customer_net_name }}</span>
        <span v-if="scope.row.blacklist_type === 3">{{ scope.row.bl_customer_mobile }}</span>
        <span v-if="scope.row.blacklist_type === 4">{{ scope.row.bl_receiving_address }}</span>
        <span v-if="scope.row.blacklist_type === 5">{{ scope.row.bl_wwid }}</span>
        <span v-if="scope.row.blacklist_type === 6">{{ scope.row.bl_shop_link }}</span>
      </template>

      <!-- 店铺维度 -->
      <template slot="blacklist_type" slot-scope="scope">
        <span v-if="scope.row.blacklist_type === 0">店铺名称</span>
        <span v-if="scope.row.blacklist_type === 1">客户主体</span>
        <span v-if="scope.row.blacklist_type === 2">店铺网名</span>
        <span v-if="scope.row.blacklist_type === 3">客户手机</span>
        <span v-if="scope.row.blacklist_type === 4">收货地</span>
        <span v-if="scope.row.blacklist_type === 5">旺旺ID</span>
        <span v-if="scope.row.blacklist_type === 6">店铺链接</span>
        <span v-if="scope.row.blacklist_type === 7">全维度</span>
      </template>

      <!-- 品牌/商品维度 -->
      <template slot="brand_product_dimension" slot-scope="scope">
        <span v-if="scope.row.brand_product_dimension === 0">部分品牌</span>
        <span v-if="scope.row.brand_product_dimension === 1">部分商品</span>
        <span v-if="scope.row.brand_product_dimension === 2">全品牌</span>
      </template>

      <!-- 状态 -->
      <template slot="bl_audit_status" slot-scope="scope">
        <el-tag v-if="scope.row.bl_audit_status === 0" type="warning">草稿</el-tag>
        <el-tag v-if="scope.row.bl_audit_status === 1" type="success">已审核</el-tag>
        <el-tag v-if="scope.row.bl_audit_status === 2" type="primary">待审核</el-tag>
        <el-tag v-if="scope.row.bl_audit_status === -1" type="info">停用</el-tag>
      </template>

      <!-- 被拦截次数 -->
      <template slot="system_intercepted_times" slot-scope="scope">
        {{ scope.row.system_intercepted_times }}
        <i
          v-if="scope.row.system_intercepted_times"
          slot="reference"
          class="el-icon-zoom-in"
          style="color: #42b983; font-size: 14px; font-weight: 900; float: right"
          @click="see_log(scope.row, 'InterceptLog')"
        ></i>
      </template>

      <!-- 品牌名称/商品数量 -->
      <template slot="brand_name" slot-scope="scope">
        <!-- 部分商品 -->
        <div v-if="scope.row.brand_product_dimension === 1">
          <div class="row_flex">
            <div class="row_width">
              <span v-for="(item, index) in scope.row.brand_and_goods_list" :key="index">
                {{ item.brand_name }}
                <el-tag v-if="item.goods_list !== null" type="danger">{{ item.goods_list.length }}</el-tag>
                <span v-if="!(index === scope.row.brand_and_goods_list.length - 1)">,</span>
              </span>
            </div>

            <div>
              <el-popover placement="right" width="400" trigger="click">
                <div class="title">已添加品牌/商品数量</div>
                <div>
                  <el-tag v-for="(item, index) in scope.row.brand_and_goods_list" v-show="item.goods_list !== null" :key="index" class="content_btn">
                    <el-tooltip placement="bottom-start" effect="light">
                      <div slot="content" style="width: 400px; max-height: 340px; overflow: auto">
                        <div class="title">详情</div>
                        <el-tag v-for="(itemChild, indexChild) in item.goods_list" :key="indexChild" class="content_btn" round style="line-height: 30px">
                          {{ itemChild.goods_no }}
                        </el-tag>
                      </div>
                      <span v-if="item.goods_list !== null">
                        {{ item.brand_name }}
                        <el-badge :value="item.goods_list.length" class="mark" style="margin-top: 10px" />
                      </span>
                    </el-tooltip>
                  </el-tag>
                </div>
                <i slot="reference" class="el-icon-zoom-in" style="color: #42b983; font-size: 14px; font-weight: 900"></i>
              </el-popover>
            </div>
          </div>
        </div>
        <!-- 部分品牌 -->
        <div v-if="scope.row.brand_product_dimension === 0" class="row_width">
          <span v-for="(item, index) in scope.row.brand_and_goods_list" :key="index">
            {{ item.brand_name }}
            <span v-if="!(index === scope.row.brand_and_goods_list.length - 1)">,</span>
          </span>
        </div>
        <!-- 全部品牌 -->
        <div v-else>{{ scope.row.brand_name }}</div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="set_status()">
          <span>设置状态</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="row.id" title="操作日志" show-type="text" type="fx_blacklist_log" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 添加信息动态组件 -->
    <component :is="url" :row="row" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive
import Log from '@/components/Log'
import {
  GetDetail,
  GetBrand, // 获取品牌列表
  exportExcel // 导出表格
} from '@/api/blackList/BlacklistDetails'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'BlacklistDetails',
  directives: { waves },
  components: {
    // 组件的引用
    // 高级搜索
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      form: {
        page_size: 50,
        page_no: 1,
        brand_name: '',
        bl_shop_name: '',
        bl_customer_mobile: '',
        goods_no: '',
        bl_customer_subject: '',
        bl_customer_net_name: '',
        blacklist_no: '',
        bl_audit_status: '',
        brand_product_dimension: '',
        blacklist_type: '',
        bl_wwid: '',
        bl_shop_link: '',
        bl_receiving_address: '',
        blacklist_reason: ''
      },
      // 表格数据
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,

      bl_audit_statusArr: [
        { label: '已审核', value: 1 },
        { label: '待审核', value: 2 },
        { label: '草稿', value: 0 },
        { label: '停用', value: -1 }
      ],
      brand_product_dimensionArr: [
        { label: '部分品牌', value: 0 },
        { label: '部分商品', value: 1 },
        { label: '全品牌', value: 2 }
      ],
      blacklist_typeArr: [
        { label: '店铺名称', value: 0 },
        { label: '客户主体', value: 1 },
        { label: '店铺网名', value: 2 },
        { label: '客户手机', value: 3 },
        { label: '收货地', value: 4 },
        { label: '旺旺ID', value: 5 },
        { label: '店铺链接', value: 6 },
        { label: '全维度', value: 7 }
      ],
      // 品牌名称下拉数组
      brandArr: [],
      excelFlag: false,
      url: '',
      row: {}
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.GetBrand()
    this.getList()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    // 清空查询条件
    clearQuery() {
      this.form.blacklist_type = ''
      this.form.brand_product_dimension = ''
      this.$refs['form'].resetFields()
    },
    handleFilter() {
      this.form.page_no = 1
      this.getList()
    },
    // 请求品牌列表下拉菜单的数据
    GetBrand() {
      GetBrand().then(res => {
        if (res.data.res_status_code === '0') {
          this.brandArr = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 列表查询
    getList() {
      this.listLoading = true
      const params = {
        page_size: this.form.page_size,
        page_no: this.form.page_no,
        brand_name: this.form.brand_name,
        bl_shop_name: this.form.bl_shop_name,
        bl_customer_mobile: this.form.bl_customer_mobile,
        goods_no: this.form.goods_no,
        bl_customer_subject: this.form.bl_customer_subject,
        bl_customer_net_name: this.form.bl_customer_net_name,
        blacklist_no: this.form.blacklist_no,
        bl_audit_status: this.form.bl_audit_status,
        brand_product_dimension: this.form.brand_product_dimension === '' ? -1 : this.form.brand_product_dimension,
        blacklist_type: this.form.blacklist_type === '' ? -1 : this.form.blacklist_type,
        bl_wwid: this.form.bl_wwid,
        bl_shop_link: this.form.bl_shop_link,
        bl_receiving_address: this.form.bl_receiving_address,
        blacklist_reason: this.form.blacklist_reason
      }
      GetDetail(params).then(res => {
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
    // 导出数据
    exportExcel() {
      this.excelFlag = true
      const params = {
        page_size: this.form.page_size,
        page_no: this.form.page_no,
        brand_name: this.form.brand_name,
        bl_shop_name: this.form.bl_shop_name,
        bl_customer_mobile: this.form.bl_customer_mobile,
        goods_no: this.form.goods_no,
        bl_customer_subject: this.form.bl_customer_subject,
        bl_customer_net_name: this.form.bl_customer_net_name,
        blacklist_no: this.form.blacklist_no,
        bl_audit_status: this.form.bl_audit_status,
        brand_product_dimension: this.form.brand_product_dimension === '' ? -1 : this.form.brand_product_dimension,
        blacklist_type: this.form.blacklist_type === '' ? -1 : this.form.blacklist_type,
        bl_wwid: this.form.bl_wwid,
        bl_shop_link: this.form.bl_shop_link,
        bl_receiving_address: this.form.bl_receiving_address,
        blacklist_reason: this.form.blacklist_reason
      }
      exportExcel(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.excelFlag = false
          window.open(res.data.res_content.urlPath)
        } else {
          this.$message.error(res.data.res_message)
          this.excelFlag = false
        }
      })
    },
    selectInit(row, index) {
      return true
    },
    btnClick(val) {
      console.log(val)
    },
    see_log(row, url) {
      this.row = row
      // 定义一个标识 0 黑名单详情里面日志   1 黑名单管理的日志
      this.row.see_flag = 0
      this.url = resolve => require([`./components/${url}.vue`], resolve)
    },
    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.row = row
    },
    // 点击设置状态

    set_status() {
      this.$confirm('本页面不能进行任何增删改操作！点击去设置按钮会跳转至黑名单管理页面自动将需要调整项筛选出来, 请确认是否进行设置?', '提示', {
        confirmButtonText: '去设置',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            id: this.row.id
          }
          this.$router.push({
            name: 'blacklistManagement',
            params: params
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消设置'
          })
        })
    },
    see_code(row) {
      const params = {
        id: row.id
      }
      this.$router.push({
        name: 'blacklistManagement',
        params: params
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.row {
  display: flex;
  justify-content: space-between;
}
.row_flex {
  display: flex;
  justify-content: space-between;
}
.row_width {
  display: block;
  width: 90%;
  overflow: hidden; /*超出部分隐藏*/
  white-space: nowrap; /*不换行*/
  text-overflow: ellipsis; /*超出部分文字以...显示*/
}

.title {
  font-size: 18px;
  font-weight: 900;
}
.content_btn {
  margin: 4px;
  height: 30px;
}
</style>
