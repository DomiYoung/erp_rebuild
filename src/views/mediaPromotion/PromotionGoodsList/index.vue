<template>
  <div class="app-container padding-tabs kol_home">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item search" :is-show-more="false">
        <div slot="searchHeader" class="promotion-date">
          <el-select
            v-model="listQuery.action_flag"
            v-trim
            clearable
            filterable
            placeholder="全部状态"
            style="width: 200px;"
            class="filter-item"
          >
            <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <el-select v-model="query_type" v-trim style="width: 110px;" class="filter-item" @change="handleFilterChange">
            <el-option label="商品简称" value="1" />
            <el-option label="商品编码" value="2" />
            <el-option label="添加人" value="3" />
            <el-option label="品牌名" value="4" />
          </el-select>
          <el-input
            v-if="query_type == '1'"
            v-model="listQuery.alias"
            v-trim
            clearable
            placeholder="商品简称"
            class="filter-item"
            style="width:200px;margin-left:-5px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-if="query_type == '2'"
            v-model="listQuery.wdt_spec_no"
            v-trim
            clearable
            placeholder="商品编码"
            class="filter-item"
            style="width:200px;margin-left:-5px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-if="query_type == '3'"
            v-model="listQuery.user_name"
            v-trim
            clearable
            placeholder="添加人"
            class="filter-item"
            style="width:200px;margin-left:-5px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-if="query_type == '4'"
            v-model="listQuery.brand_name"
            v-trim
            clearable
            placeholder="品牌名"
            class="filter-item"
            style="width:200px;margin-left:-5px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div class="button">
            <el-button class="filter-item ml_05" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
          <div>
            <el-button v-waves class="filter-item" type="primary" @click="handleAddGoods()">添加商品</el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :height="tableHeight"
      :list="list"
      :total="total"
      field-conf-method="GetPromoteproducts"
      :list-loading="listLoading"
      :list-query="listQuery"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="alias" slot-scope="scope">
        <span v-if="scope.row.alias">{{ scope.row.alias }}</span>
        <span v-else class="newprice1">商品简称未维护，请联系品牌经理。</span>
      </template>
      <template slot="action_flag" slot-scope="scope">
        <el-tag v-if="scope.row.action_flag === 1" type="success">启用</el-tag>
        <el-tag v-if="scope.row.action_flag === 0" type="danger">停用</el-tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- 编辑 -->
        <el-dropdown-item
          v-if="activeTableRow.action_flag === 1"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleAddGoods(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.action_flag === 0"
          :disabled="activeTableRow.alias === '' && activeTableRow.action_flag === 0"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleStart(activeTableRow)"
        >
          <span>启用</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.action_flag === 1"
          size="mini"
          icon="el-icon-video-pause"
          @click.native="handlePause(activeTableRow)"
        >
          <span>停用</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            class="logBtn"
            title="操作记录"
            show-type="text"
            type="celeb_promote_product_config_tbl"
          />
        </el-dropdown-item>
        <el-dropdown-item size="mini" @click.native="handleDelete(activeTableRow)">
          <i class="el-icon-delete newprice1"></i>
          <span>删除商品</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :title="type === 'add' ? '添加商品' : '编辑商品'"
      :visible.sync="dialogAddVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="800px"
    >
      <el-form ref="query_goods" :model="query_goods" :rules="rules" label-position="top">
        <el-row :gutter="10">
          <el-col style="height:74px">
            <el-form-item label="商品编码" prop="wdt_spec_no">
              <el-input
                v-model="query_goods.wdt_spec_no"
                v-trim
                :class="[isRed == true ? 'codeCls' : '']"
                type="text"
                placeholder="请输入商品编码"
                clearable
                style="width:200px"
                @change="QueryGoods($event)"
              />
              <span v-if="isRed == true" class="errorTip">商品编码错误，请确认后重试。</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="7">
            <el-form-item label="商品简称" prop="alias">
              <el-input
                v-model="goods_info.alias"
                v-trim
                type="text"
                placeholder="商品简称"
                clearable
                disabled
                style="width:200px"
              />
            </el-form-item>
          </el-col>
          <el-col :span="17">
            <el-form-item label="商品名称" prop="goods_name">
              <el-input
                v-model="goods_info.goods_name"
                v-trim
                type="text"
                placeholder="商品名称"
                clearable
                disabled
                style="width:100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="7">
            <el-form-item label="归属品牌" prop="brand_name">
              <el-input
                v-model="goods_info.brand_name"
                v-trim
                type="text"
                placeholder="归属品牌"
                clearable
                disabled
                style="width:200px"
              />
            </el-form-item>
          </el-col>
          <el-col :span="7">
            <el-form-item label="推广状态" prop="action_flag">
              <el-select
                v-model="query_goods.action_flag"
                v-trim
                :disabled="isdisabled"
                placeholder="全部状态"
                style="width: 200px;"
              >
                <el-option v-for="item in statusList" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="14">
            <el-form-item label="蓝词" prop="blue_words">
              <el-input
                v-model.trim="goods_info.blue_words"
                type="textarea"
                placeholder="请输入预期蓝词,如有多个可使用逗号隔开"
                clearable
                :autosize="{ minRows: 2, maxRows: 10 }"
                show-word-limit
              />
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="Brief 附件" prop="file_list">
              <UploadFile
                id="logo2"
                :is-allow="true"
                :version="2"
                :files.sync="goods_info.file_list"
                :max-files="5"
                class="uploadClas"
                @changeFileList="uploadFile"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAddVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promotionGoodsList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'
import UploadFile from '@/components/UploadFile'
import Log from '@/components/Log'
import FormApis from '@/api/commonPage/commonForm.js'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'PromotionGoodsList',
  directives: { waves },
  components: {
    Contextmenu,
    Log,
    UploadFile,
    AdvancedSearch,
    CommonTable
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: 750
    }
  },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        alias: '',
        wdt_spec_no: '',
        brand_name: '',
        user_name: ''
      },
      statusList: [
        {
          value: 0,
          label: '停用'
        },
        {
          value: 1,
          label: '启用'
        }
      ],
      activeTableRow: {},
      query_type: '1',
      list: [],
      listLoading: false,
      dialogAddVisible: false,
      query_goods: {
        wdt_spec_no: '',
        action_flag: 1
      },
      goods_info: {
        file_list: [],
        spec_id: '',
        product_id: '',
        alias: '',
        goods_name: '',
        brand_name: '',
        blue_words: ''

      },
      rules: {
        wdt_spec_no: [{ required: true, message: '请输入商品编码', trigger: 'blur' }]
      },
      isRed: false,
      isdisabled: false,
      btnLoading: false,
      type: 'add'
    }
  },
  created() {
    this.getList()
  },

  methods: {
    parseTime,

    getList() {
      this.listLoading = true
      Api.GetPromoteProductList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
    // 添加商品
    handleAddGoods(row) {
      this.dialogAddVisible = true
      this.$nextTick(() => {
        this.$refs.query_goods.resetFields
        this.$set(this.query_goods, 'wdt_spec_no', '')
        this.goods_info.alias = ''
        this.goods_info.goods_name = ''
        this.goods_info.brand_name = ''
        this.isdisabled = false
        this.type = 'add'
        if (row) {
          this.$set(this, 'goods_info', Object.assign({}, row))
          this.$set(this.query_goods, 'wdt_spec_no', row.wdt_spec_no)
          this.$set(this.query_goods, 'action_flag', row.action_flag)
          this.type = 'edit'
          // 获取附件接口
          this.getFilesList()
        }
      })
    },

    getFilesList() {
      const params = {
        module: 'sales',
        params: {
          id: this.goods_info.id || 0,
          docModel: 'CelebPromoteProductModule'
        }
      }
      FormApis.GetDocFileList({
        ...params
      }).then((res) => {
        const { res_status_code, res_content = [] } = res.data
        if (+res_status_code === 0) {
          this.$set(this.goods_info, 'file_list', res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    QueryGoods(val) {
      if (val) {
        Api.QueryGoods({ wdt_spec_no: val }).then(res => {
          if (res.data.res_status_code === '0') {
            this.goods_info = res.data.res_content
            this.$set(this, 'isRed', false)
            if (!this.goods_info.alias) {
              this.$set(this.query_goods, 'action_flag', 0)
              this.$set(this, 'isdisabled', true)
            } else {
              this.$set(this.query_goods, 'action_flag', 1)
              this.$set(this, 'isdisabled', false)
            }
          } else {
            this.$set(this, 'isRed', true)
            this.goods_info.alias = ''
            this.goods_info.goods_name = ''
            this.goods_info.brand_name = ''
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.$set(this, 'isRed', false)
      }
    },

    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.activeTableRow = row
      this.$refs.menu.openMenu(row, column, event)
    },
    // 保存商品
    submitSave() {
      this.$refs.query_goods.validate((valid) => {
        if (valid) {
          // 判断附件是否存在，存在需要调用附件保存接口
          this.submitSaveGoods()
        } else {
          false
        }
      })
    },

    // 保存接口
    submitSaveGoods() {
      const query_goods = Object.assign({}, this.query_goods)
      query_goods.spec_id = this.goods_info.spec_id
      query_goods.product_id = this.goods_info.id
      query_goods.blue_words = this.goods_info.blue_words
      delete query_goods.wdt_spec_no
      if (this.type === 'edit') {
        query_goods.id = this.goods_info.id
        query_goods.product_id = this.goods_info.product_id
      }
      this.btnLoading = true
      Api.SaveProduct(query_goods).then(res => {
        this.btnLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogAddVisible = false
          // 附件保存方法

          if (this.goods_info.file_list.length > 0) {
            this.uploadSubmit(res.data.res_content)
          }
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 附件保存方法
    uploadSubmit(id) {
      console.log(id, this.goods_info.file_list)
      const param = {
        docModel: 'CelebPromoteProductModule',
        id: id || 0,
        file_list: this.goods_info.file_list
      }
      const params = {
        module: 'celeb',
        params: { ...param }
      }
      FormApis.SaveFiles(params).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleFilter() {
      this.getList()
    },

    uploadFile(fileList) {
      this.goods_info.file_list = fileList
    },

    handleFilterChange() {
      this.listQuery.alias = ''
      this.listQuery.wdt_spec_no = ''
      this.listQuery.brand_name = ''
      this.listQuery.user_name = ''
    },
    // 停用
    handlePause(row) {
      const goods = Object.assign({}, row)
      goods.action_flag = 0
      this.updateProduct(goods.id, goods.action_flag)
    },
    // 启用
    handleStart(row) {
      const goods = Object.assign({}, row)
      goods.action_flag = 1
      this.updateProduct(goods.id, goods.action_flag)
    },
    // 修改状态
    updateProduct(id, flag) {
      Api.UpdateProduct({ id: id, action_flag: flag }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Api.DeleteProduct({ id: row.id }).then(response => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    }
  }
}
</script>
<style scoped>
.codeCls>>>.el-input__inner {
  border: 1px solid #ff3333;
}

.errorTip {
  display: block;
  color: #F56C6C;
  font-size: 12px;
}

.operate {
  font-size: 16px;
  color: #606266;
  margin: 0;
}

.operate>>>.Log_icon {
  font-size: 16px;
  color: #606266;
}
</style>
