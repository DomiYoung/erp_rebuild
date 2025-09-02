<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: your name
 * @LastEditTime: 2021-08-10 18:37:15
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.title" placeholder="请输入活动名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />

          <el-select v-trim v-model="listQuery.type" class="filter-item" clearable style="width: 150px;" placeholder="活动类型" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.PromotionApplyType" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" class="filter-item" clearable style="width: 150px;" placeholder="活动状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.PromotionApplyStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.shop_name" placeholder="参与活动店铺" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" class="filter-item" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">创建活动</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动编码" prop="id">
                  <el-input v-trim v-model="listQuery.id" placeholder="请输入活动编码" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="活动维度" prop="settlement_type">
                  <el-select v-trim v-model="listQuery.settlement_type" class="filter-item" clearable style="width: 150px;" placeholder="活动维度" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.PromotionApplyDimension" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="创建人" prop="goods_code">
                  <el-input v-trim v-model="listQuery.creator" placeholder="请输入创建人" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品类型" prop="goods_name">
                  <el-select v-trim v-model="listQuery.goods_type" class="filter-item" clearable style="width: 200px;" placeholder="商品类型" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.PromotionApplyGoodsType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="活动开始日期" prop="activity_start_time">
                  <el-date-picker v-trim v-model="activity_start_time" value-format="yyyy-MM-dd HH:mm:ss" style="width: 100%;vertical-align: middle;" type="datetimerange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeActivityStartTime"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="活动创建日期" prop="activity_create_time">
                  <el-date-picker v-trim v-model="activity_create_time" value-format="yyyy-MM-dd HH:mm:ss" style="width: 100%;vertical-align: middle;" type="datetimerange" range-separator="—" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeActivityCreateTime"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <ActivityDetailList
      v-if="('list' in listData)"
      ref="activityList"
      :list-data="listData"
      :base-info="baseInfoData"
      :list-loading="listLoading"
      @gotoProductPage="gotoProductPage"
      @rightMenuOperation="rightMenuOperation"
      @handleLook="handleLook"
      @refresh="getList"/>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleLook(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if=" (activeTableRow.active_status == '0' || activeTableRow.active_status == 6) && activeTableRow.is_create_approval"
          size="mini"
          icon="el-icon-position"
          @click.native="handleCommonOperator(activeTableRow, 'SubmitPromotion', 0)">
          <span>提交审核 </span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.active_status == '1' && activeTableRow.is_recall_approval"
          size="mini"
          icon="el-icon-remove"
          @click.native="handleCommonOperator(activeTableRow, 'ReCall', 1)">
          <span>撤销审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(activeTableRow.active_status == '0' || activeTableRow.active_status == 6) && activeTableRow.is_create_approval"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(activeTableRow.active_status == '0' || activeTableRow.active_status == 6)"
          size="mini"
          icon="el-icon-delete"
          @click.native="handleCommonOperator(activeTableRow, 'DeletePromotion', 3)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="(activeTableRow.active_status == 3 || activeTableRow.active_status == 4 )"
          size="mini"
          icon="el-icon-circle-close"
          @click.native="handleCommonOperator(activeTableRow, 'ClosePromotion', 2)">
          <span>结束</span>
        </el-dropdown-item>
        <!-- 只可业务操作 -->
        <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleEdit( activeTableRow, 4 )">
          <span>复制</span>
        </el-dropdown-item>
        <!-- 只可审批人操作 -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-s-custom"
                    v-if="( activeTableRow.active_status == 1 ) && activeTableRow.is_pending_approval"
                    @click.native="handleAudit(activeTableRow)">
                    <span>审核</span>
                </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :is-custom="true" :custom-data="logData" :id="activeTableRow.id" title="操作日志" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="false"
      :width="1400"
      :icon-flag="false"
      :is-show-log="false"
      top="2vh"
      height="650"
      title="活动商品"
      @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ActivityProductList v-if="recombinationShow" :obj-data="objData" from-path="list" list-type="1" @handleCloseThat="handleCloseThat" @handleFreshThat="handleFreshThat" />
        </transition>
      </div>
    </Recombination>
    <el-dialog v-if="dialogRejectToCustomerAuditVisible" :visible.sync="dialogRejectToCustomerAuditVisible" :close-on-click-modal="false" :append-to-body="true" title="审核" width="600px">
      <el-form ref="rejectToCustomerAuditForm" :model="rejectToCustomerAuditFormdata" label-position="right" label-width="120px">
        <el-form-item label="审核状态" prop="op_type">
          <el-radio-group v-trim v-model="rejectToCustomerAuditFormdata.op_type">
            <el-radio :label="1">通过</el-radio>
            <el-radio :label="0">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="原因" prop="remark">
          <el-input :rows="4" v-trim v-model="rejectToCustomerAuditFormdata.remark" type="textarea" placeholder="请输入原因"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRejectToCustomerAuditVisible = false">取消</el-button>
        <el-button :loading="customerAuditLoading" type="primary" @click="submitRejectToCustomerAudit()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Apis from '@/api/activitySetpriceManagement/activityManagementList.js'
import { mapGetters, mapMutations } from 'vuex'
import { GetBaseData, GetBrandList, GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Recombination from '@/components/Recombination'
import ActivityDetailList from '../components/ActivityDetailList' // 活动列表
import ActivityProductList from '../components/ActivityProductList' // 活动商品（点击列表中活动商品显示）

export default {
  name: 'ActivityManagementList',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    Log,
    Recombination,
    ActivityDetailList, // 活动列表
    ActivityProductList // 活动商品列表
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      activity_start_time: '', // 查询条件_活动开始时间
      activity_create_time: '', // // 查询条件_活动创建时间
      list: [],
      activeTableRow: {},
      fieldConf: {},
      baseInfo: [],
      brandList: [], // 品牌
      listData: {}, // 传入列表数据源
      listLoading: false, // 列表Loading
      recombinationShow: false, //
      baseInfoData: {}, // 下拉框数据（传递给子组件 不需要在调用一次接口）
      objData: {}, //
      ruleFormRemark: {
        note: '' // 备注
      }, // 添加备注
      dialogRejectToCustomerAuditVisible: false,
      rejectToCustomerAuditFormdata: { op_type: 1 },
      customerAuditLoading: false,
      submitCustomeLoading: false,
      logData: {},
      rejectToCustomerAuditFormRules: {
        remark: [
          { required: true, message: '请输入驳回原因', trigger: 'blur' }
        ],
        op_type: [
          { required: true, message: '请选择审核状态', trigger: 'change' }
        ]
      },
      sessionData: {}

    }
  },
  computed: {

  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name)).query
    }
    sessionStorage.setItem('isActivityAudit', 0)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    ...mapMutations({
      setTabProductSelected: 'SET_TAB_PRODUCT_SELECTED',
      chooseListProduct: 'CHOOSE_LIST_PRODUCT'
    }),
    // SubmitTfxActivity, // 提交
    // RevokeTfxActivity, // 撤销
    // EarlyEndTfxActivity, // 结束
    // DeleteTfxActivity, // 删除
    // CopyTfxActivity, // 复制
    // InvalidTfxActivity, // 作废
    async getInfo() {
      await GetBaseData({
        codetypes:
                'PromotionApplyDimension,PromotionApplyType,PromotionApplyStatus,PromotionApplyGoodsType'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
          const { PromotionApplyStatus } = this.baseInfo
          const arr = PromotionApplyStatus.filter(item => item['value'] != 2)
          this.$set(this.baseInfo, 'PromotionApplyStatus', arr)
          this.baseInfoData = response.data.res_content
          // 如果有审核权限，默认选待审核
          // if(this.checkPermissionByMeta('ywCheck',this.$route.meta.page_functions)=='9') {
          //     this.$set(this.listQuery, 'status', '7');
          // }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetUserPower({
        modular_key: 'settlement_promotionapply'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          // 如果有审核权限，默认选待审核
          if (this.checkPermissionByMeta('ywCheck', this.$route.meta.page_functions) == '9' && response.data.res_content) {
            sessionStorage.setItem('isActivityAudit', 1)
            this.$set(this.listQuery, 'status', '7')
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
      })
      this.getList()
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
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
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    /**
     * @description: 查询列表
     * @param {type}
     * @return {type}
     */
    getList(data = {}) {
      this.listLoading = true
      const listQuery = Object.assign({ }, this.listQuery, data.tableListQuery)
      listQuery['modular_key'] = 'settlement_promotionapply'
      if (data.tableListQuery) {
        this.sessionData.query = Object.assign(listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        this.sessionData.query = Object.assign({}, listQuery)
      }
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.sessionData))
      Apis.GetPromotionList(this.sessionData.query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list.map(item => {
            item['shop_name'] = item['shop_name'].split(',')
            return item
          })
          const total = response.data.res_content.total_count
          const field_conf = response.data.res_content.field_conf
          this.$set(this, 'listData', { list, total, field_conf })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 新增
     * @param {type}
     * @return {type}
     */
    handleAdd(row) {
      this.$router.push({
        path: 'createActivity',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'activityManagementList'
        }
      })
    },
    /**
     * @description: 修改
     * @param {type}
     * @return {type}
     */
    handleEdit(row, type) {
      this.$router.push({
        path: 'createActivity',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          hdtype: row.type, // 0 单品促销 1 满送
          type: type || 2, // 1 新增 2 修改 3 查看 4 复制
          backUrl: 'activityManagementList'
        }
      })
    },
    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleLook(row) {
      this.$router.push({
        path: 'viewActivity',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看
          hdtype: row.type, // 0 单品促销 1 满送
          backUrl: 'activityManagementList'
        }
      })
    },
    /**
     * @description: 审批
     * @param {type}
     * @return {type}
     */
    handleAudit(row) {
      this.dialogRejectToCustomerAuditVisible = true
      this.$nextTick(() => {
        this.rejectToCustomerAuditFormdata = Object.assign({}, { op_type: 1 })
        this.rejectToCustomerAuditFormdata.id = row.id
        this.rejectToCustomerAuditFormdata.modular_key = 'settlement_promotionapply'
      })
      this.$forceUpdate()
    },
    /**
     * @description: 提交审核
     * @param {type}
     * @return {type}
     */
    submitRejectToCustomerAudit(row) {
      this.$refs['rejectToCustomerAuditForm'].validate(valid => {
        if (valid) {
          if (this.rejectToCustomerAuditFormdata.op_type == 1) {
            this.customerAuditLoading = true
            // 通过
            this.$confirm(`确定通过?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              Apis.ApprovalPromotion(this.rejectToCustomerAuditFormdata).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '审核成功！'
                  })
                  this.dialogRejectToCustomerAuditVisible = false
                  this.getList()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                this.customerAuditLoading = false
              })
            }).catch(() => {
              this.customerAuditLoading = false
            })
          } else {
            if (!this.rejectToCustomerAuditFormdata.remark) {
              return this.$message({
                type: 'error',
                message: '请输入驳回原因'
              })
            }
            this.customerAuditLoading = true
            this.$confirm(`确定驳回?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              Apis.RejectPromotion(this.rejectToCustomerAuditFormdata).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '驳回成功！'
                  })
                  this.dialogRejectToCustomerAuditVisible = false
                  this.getList()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                this.customerAuditLoading = false
              })
            }).catch(() => {
              this.$message({
                type: 'info',
                message: `已取消驳回`
              })
              this.customerAuditLoading = false
            })
          }
        } else {
          return false
        }
      })
    },
    /**
     * @description: 通用方法
     * @param {type}
     * @return {type} 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
     */
    handleCommonOperator(row, optMethod, type) {
      // 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
      const optTypeMap = new Map([
        [0, '提交'],
        [1, '撤销'],
        [2, '结束'],
        [3, '删除'],
        [4, '复制'],
        [5, '作废'],
        [6, '提前截止']
      ])
      const optName = optTypeMap.get(type)
      this.$confirm(`确认${optName}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              id: row.id,
              modular_key: type <= 1 ? 'settlement_promotionapply' : ''
            }
            Apis[optMethod]({
              ...params
            }).then(res => {
              done()
              this.dialogHistoryVisible = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: `${optName}成功`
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
      }).catch((err) => {
        console.log(err)
        this.$message({
          type: 'info',
          message: '已取消提交'
        })
      })
    },
    /**
         * @description: 打开右键
         * @param {type}
         * @return {type}
         */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
         * @description: 跳转到商品选择界面
         * @param {type}
         * @return {type}
         */
    gotoProductPage(row) {
      this.objData = {}
      this.objData = row
      this.chooseListProduct({})
      this.chooseListProduct(row)
      this.$refs.Recombination.handleOpenDialog()
      this.recombinationShow = true
    },
    /**
         * @description: 右键
         * @param {*}
         * @return {*}
         */
    rightMenuOperation(childRow) {
      const { row, column, event } = childRow
      this.logData = {
        listQuery: {
          'main_operation_name': 'promotion_apply_tbl',
          'children': [
            {
              'detail_operation_name': 'promotion_apply_shop_tbl'
            },
            {
              'detail_operation_name': 'promotion_apply_gift_rule_tbl'
            },
            {
              'detail_operation_name': 'promotion_apply_main_goods_tbl'
            },
            {
              'detail_operation_name': 'promotion_apply_main_suit_tbl',
              'children': [
                {
                  'detail_operation_name': 'promotion_apply_main_suit_detail_tbl'
                }
              ]
            },
            {
              'detail_operation_name': 'promotion_apply_gift_goods_tbl'
            },
            {
              'detail_operation_name': 'promotion_apply_gift_suit_tbl',
              'children': [
                {
                  'detail_operation_name': 'promotion_apply_gift_suit_detail_tbl'
                }
              ]
            }
          ],
          'user_id': 'string',
          'key': row.id,
          'request_type': 'string',
          'order_by': 'string',
          'direction': 'string'
        }
      }
      this.openMenu(row, column, event)
    },
    /**
         * @description: 更改活动开始日期
         * @param {type}
         * @return {type}
         */
    changeActivityStartTime() {
      this.$set(
        this.listQuery,
        'active_time_from',
        (this.activity_start_time && this.activity_start_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'active_time_to',
        (this.activity_start_time && this.activity_start_time[1]) || ''
      )
    },
    /**
         * @description: 更改活动创建日期
         * @param {type}
         * @return {type}
         */
    changeActivityCreateTime() {
      this.$set(
        this.listQuery,
        'create_time_from',
        (this.activity_create_time && this.activity_create_time[0]) || ''
      )
      this.$set(
        this.listQuery,
        'create_time_to',
        (this.activity_create_time && this.activity_create_time[1]) || ''
      )
    },
    /**
         * @description: 活动商品
         * @param {*}
         * @return {*}
         */
    handleBeforeClose() {
      this.objData = {}
      this.recombinationShow = false
    },
    handleCloseThat() {},
    handleFreshThat() {}

  }
}
</script>
<style lang='scss' scoped>
    a {
    color: rgb(66, 185, 131);
    text-decoration: underline;
    }
    .nickname-tooltip-container {
    .el-col-6 {
        padding: 4px;
        border: 1px solid #EBEEF5;
    }
}

/deep/ .el-date-editor .el-range-separator {
    width: 8%;
}

.custome-show-tip-table {
    display: table;
    border-collapse: collapse;
    border-color: grey;
    color: #606266;
    & tr td {
        border:1px solid #ebeef5;
        padding: 12px 10px;
        width: 180px;
        text-overflow: ellipsis;
        min-height: 0px;
        line-height: 23px;
    }
    tr {
        background-color: #fff;
    }
    td {
        border-right: 1px solid #ebeef5;
        border-bottom: 1px solid #ebeef5;
        padding: 12px 0;
        min-width: 0;
        box-sizing: border-box;
        text-overflow: ellipsis;
        vertical-align: middle;
        position: relative;
        text-align: left;
        display: table-cell;
    }
}

</style>
