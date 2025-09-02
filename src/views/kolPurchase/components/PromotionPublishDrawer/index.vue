<!--
 * @Descripttion: 推广发布详情组件
 * @Author: wangqi
 * @Date: 2024-07-10 15:42:18
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-31 13:29:56
-->
<template>
  <el-drawer
    :title="drawerTitle"
    :append-to-body="true"
    :wrapper-closable="false"
    :visible.sync="drawerVisible"
    size="1000px"
    direction="rtl"
    custom-class="drawer-container"
  >
    <div v-loading="loading" class="allaccept kol_home kol_container">
      <div v-if="isShowHearderInfo" v-loading="infoLoading" class="border pr flex_start_start hgt140 pd10">
        <!-- 达人信息 -->
        <div class="wth250">
          <ExpertInformation :detail-obj="expertInformationObj" />
        </div>
        <!-- 推广合作内容  -->
        <div class="mg_0_20 wth300">
          <PromoteCooperationContent :detail-obj="expertInformationObj" />
        </div>
        <!-- 推广金额  -->
        <PromotionAmount :detail-obj="expertInformationObj" />
      </div>
      <el-form
        ref="ruleForm"
        :model="promotionLaunchData"
        :disabled="!isCanEdit"
        :rules="rules"
        class="mg_20_0"
        label-width="120px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="发布单号">
              <span class="spanbg">{{ promotionLaunchData.launch_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单据状态">
              <span class="spanbg">{{ promotionLaunchData.status_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单据类型">
              <span class="spanbg">{{ promotionLaunchData.doc_type_name }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col v-if="isPromotionLaunch" :span="16">
            <el-form-item
              prop="publish_link"
              label="发布链接"
              :rules="isVirtualPublishBtn ? [] : rules.publish_link"
            >
              <el-input
                v-model="promotionLaunchData.publish_link"
                v-trim
                :validate-event="false"
                :disabled="statusIsPublished"
                placeholder="发布链接"
                style="width:88%;"
              />
              <a
                :href="promotionLaunchData.publish_link"
                validate-event
                target="_blank"
                class="cp bluepro"
              >点击跳转</a>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="内容形式">
              <el-cascader
                v-model="promotionLaunchData.cooperation_type_value"
                :options="cooperationTypeTree"
                :props="defaultProps"
                disabled
                class="filter-item"
                placeholder="请选择"
                clearable
              />

            </el-form-item>
          </el-col>
          <el-col :span="8">
            <span
              class="cp spanLh fz-m bluepro"
              @click="handleGoPath"
            >前往修改</span>
          </el-col>
        </el-row>
        <el-row>
          <el-col
            :span="isShowTempAmount || isPromotionLaunch?8:24"
          >
            <el-form-item
              :label="`实际${workTypeName}日期`"
              prop="launch_date_actual"
            >
              <el-date-picker
                v-model="promotionLaunchData.launch_date_actual"
                :placeholder="`请选择实际${workTypeName}日期`"
                :disabled="statusIsPublished"
                :picker-options="pickerOptions"
                type="date"
                value-format="yyyy-MM-dd"
                style="width:200px"
              />
            </el-form-item>
          </el-col>
          <el-col v-show="isShowTempAmount" :span="8">
            <el-form-item
              prop="temp_amount"
              label="暂估消耗金额"
            >
              <el-input-number
                v-model="promotionLaunchData.temp_amount"
                v-trim
                :precision="2"
                :min="0"
                :controls="false"
                :disabled="statusIsPublished"
                placeholder="请输入"
                clearable
                class="w100 inputNum"
                @focus="focus($event)"
              />
            </el-form-item>
          </el-col>
          <el-col v-if="isShowDaihuo" :span="8">
            <el-form-item
              label="带货店铺"
              prop="daihuo_shop_no"
            >
              <el-select
                v-model="promotionLaunchData.daihuo_shop_no"
                class="w100"
                clearable
                placeholder="请选择带货店铺"
              >
                <el-option
                  v-for="item in shopList"
                  :key="item.shop_no"
                  :label="item.shop_name"
                  :value="item.shop_no"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item
              label="备注"
            >
              <el-input
                v-model="promotionLaunchData.remark"
                v-trim
                type="textarea"
                rows="1"
                placeholder="请输入备注"
              />
            </el-form-item>
          </el-col>
          <!-- 是否授权热推 is_hot_push -->
          <el-col v-if="isShowHotPush" :span="16">
            <el-form-item
              label="是否授权热推"
              prop="is_hot_push"
            >
              <el-select
                v-model="promotionLaunchData.is_hot_push"
                class="wth200"
                clearable
                placeholder="请选择"
                filterable
                @change="changeIsHotPush"
              >
                <el-option
                  v-for="item in baseInfo.common_bool"
                  :key="item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="promotionLaunchData.is_hot_push" :span="16">
            <el-form-item
              label="热推合作码"
              prop="hot_code"
            >
              <el-input
                v-model="promotionLaunchData.hot_code"
                v-trim
                maxlength="11"
                onkeyup="this.value=this.value.replace(/\D|^0/g,'')"
                clearable
                placeholder="请输入热推合作码"
              />
            </el-form-item>
          </el-col>
          <div v-if="isPromotionLaunch">
            <el-col :span="16">
              <el-form-item
                label="投放要求"
                prop="put_demand"
              >
                <el-select
                  v-model="promotionLaunchData.put_demand"
                  class="wth200"
                  clearable
                  placeholder="请选择投放要求"
                >
                  <el-option
                    v-for="item in baseInfo.Put_DemandType"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="16">
              <el-form-item
                :rules="[
                  { required: promotionLaunchData.put_demand ==='1'? true:false, message: '请输入约束内容', trigger: 'change' }
                ]"
                label="约束内容"
                prop="restraint_content"
              >
                <el-input
                  v-model="promotionLaunchData.restraint_content"
                  v-trim
                  type="textarea"
                  rows="3"
                  placeholder="请输入约束内容"
                />
              </el-form-item>
            </el-col>
          </div>
        </el-row>
        <el-row>
          <el-form-item
            :label="`${workTypeName}截图`"
            prop="attach_urls"
            :rules="isVirtualPublishBtn ? [] : rules.attach_urls"
          >
            <UploadFile
              :is-allow="isCanEdit"
              :version="1"
              :files="promotionLaunchData.attach_urls"
              :accepted-files="'.jpg,.gif,.png,'"
              :max-files="9999"
              :disabled="true"
              @changeFile="changeFileList($event)"
            />
          </el-form-item>
        </el-row>
      </el-form>

    </div>
    <div class="footer">
      <div></div>
      <div>
        <el-button @click="drawerVisible = false">取消</el-button>
        <el-button
          v-if="isCanEdit"
          :loading="saveLoading"
          type="primary"
          class="primary-btn hasIcon-btn"
          @click="submitApply()"
        >{{ saveTypeName }}</el-button>
      </div>
    </div>
  </el-drawer>
</template>
<script>

import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import PromoteCooperationContent from '@/views/kolPurchase/components/PromoteCooperationContent'
import PromotionAmount from '@/views/kolPurchase/components/PromotionAmount'
import UploadFile from '@/components/UploadFile'
import { mapGetters } from 'vuex'
import '@/styles/launchAccept/Launch.scss'
import { GetWorkLaunch, SaveWorkLaunch, GetWorkBrandShop } from '@/api/kolPurchase/PromotionDetails'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { deepClone, parseTime } from '@/utils/index'
import {
  GetCooperationTypeTree
} from '@/api/kolPurchase/Promotionplan'

export default {
  name: 'PromotionPublish',
  components: {
    ExpertInformation,
    PromoteCooperationContent,
    PromotionAmount,
    UploadFile
  },
  mixins: [commonMixin],
  props: {
    isVirtualPublishBtn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      drawerVisible: false,
      expertInformationObj: {},
      PromoteCooperationContentObj: {},
      PromotionAmountObj: {},
      saveLoading: false,
      promotionLaunchData: {
        status: '0',
        is_hot_push: ''
      },
      baseInfo: {},
      loading: false,
      infoLoading: false,
      shopList: [],
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      },
      isShowHotPush: false,
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children',
        checkStrictly: true
      },
      cooperationTypeTree: []
    }
  },

  computed: {
    ...mapGetters(['userinfo']),
    drawerTitle() {
      return `推广发布${this.expertInformationObj.work_no}`
    },

    // 是否为已提交状态
    statusIsPublished() {
      const { status } = this.promotionLaunchData
      return status === 5
    },

    // 整个表单是否可编辑
    isCanEdit() {
      const { status, create_user_id } = this.promotionLaunchData
      const isCreateUserId = this.userinfo.id === create_user_id
      return (this.statusIsPublished && isCreateUserId) || status === 0 // 1.新建（草稿）2.已提交并且是创建本人）
    },

    // 是否一般推广
    isPromotionLaunch() {
      const { work_type } = this.promotionLaunchData
      return [0, 1].includes(work_type)
    },

    // 单据类型是否直播推广
    isShowTempAmount() {
      const { work_type } = this.promotionLaunchData
      const { promote_type } = this.expertInformationObj
      return [2].includes(work_type) && promote_type === 'zb_kjzb'
    },

    // 区分上传的截图类型
    workTypeName() {
      return this.isPromotionLaunch ? '发布' : '直播'
    },

    isShowHearderInfo() {
      return Object.keys(this.expertInformationObj).length > 0
    },

    // 是否展示带货相关字段
    isShowDaihuo() {
      // 推广挂链形式为挂车/团购/软广橱窗
      const { has_link } = this.expertInformationObj
      return this.isShowHearderInfo && [1, 3, 4].includes(has_link)
    },

    rules() {
      return {
        publish_link: [{ required: true, message: '请输入发布链接', trigger: ['change', 'blur'] }],
        launch_date_actual: [{ required: true, message: `请选择实际${this.workTypeName}日期`, trigger: 'change' }],
        put_demand: [{ required: true, message: '请选择投放要求', trigger: 'change' }],
        temp_amount: [{ required: true, message: '请输入暂估消耗金额', trigger: ['change', 'blur'] }],
        daihuo_shop_no: [{ required: true, message: '请选择带货店铺', trigger: 'change' }],
        attach_urls: [{ required: true, message: `请上传${this.workTypeName}截图`, trigger: 'change' }],
        is_hot_push: [{ required: true, message: '请选择是否授权热推', trigger: 'change' }],
        hot_code: [{ required: true, message: '请输入热推合作码', trigger: 'change' }, {
          pattern: /^\d{11}$/, // 正则表达式：11 位纯数字
          message: '热推合作码必须是 11 位纯数字', // 错误提示信息
          trigger: 'change' // 触发方式
        }]
      }
    },

    saveTypeName() {
      const { status } = this.promotionLaunchData
      return status === 0 ? '提交' : '保存'
    }
  },

  created() {
    this.getInfo()
    this.GetTree()
  },

  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - fetchBaseInfo()  查询base数据源
     * - GetPageTurnList() 获取title数据
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    deepClone,
    parseTime,
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('Put_DemandType,common_bool,celeb_work_cooperation_type') || {} // 使用混入方法并处理返回结果
    },

    GetTree() {
      GetCooperationTypeTree().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.cooperationTypeTree = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 级联数据处理，根据最后一级数据 获取选中数组['qt_qt'] -----> ['qt','qt_qt']
    findParentById(nodes, childId, parentId = null) {
      for (const node of nodes) {
        if (node.value === childId) {
          // 当找到子节点时，返回一个包含父节点ID和子节点ID的数组
          return [parentId, node.value]
        }
        if (node.children) {
          // 如果当前节点有子节点，递归搜索这些子节点
          const result = this.findParentById(
            node.children,
            childId,
            node.value
          )
          if (result) {
            // 如果在子节点中找到了匹配的节点，返回结果
            return result
          }
        }
      }
      // 如果在当前分支中没有找到匹配的节点，返回null
      return null
    },

    // 跳转到明细审批
    handleGoPath() {
      this.drawerVisible = false
      this.$router.push({
        name: 'PromotionDetailsApproval',
        query: {
          work_no: this.expertInformationObj.work_no,
          type: 'oneSearch'
        }
      })
    },
    handleOpen(launchData, currentRowData) {
      this.drawerVisible = true
      this.loading = true
      // platform_code === 'dy' && platform_type_value === 0 || 1
      if (currentRowData) {
        this.isShowHotPush = currentRowData.platform_code === 'dy' && [0, 1].includes(currentRowData.platform_type_value)
      }
      this.$set(this, 'expertInformationObj', {})
      this.$set(this, 'promotionLaunchData', {
        status: '0'
      })
      this.handleGetDetail(launchData)
      this.handleHearderInfo(launchData)
    },

    async handleHearderInfo(launchData) {
      this.infoLoading = true
      const { workId: id } = launchData
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteRecordPageList',
        Query: {
          id
        }
      }
      const res_content = await this.GetPageTurnList(params)
      this.$set(this, 'expertInformationObj', res_content.data_list[0])
      this.isShowDaihuo && this.getWorkBrandShop(launchData)
      // 处理内容形式
      if (this.expertInformationObj.cooperation_type_value !== null) {
        // 使用新的findNodePath方法查找节点路径
        const path = this.findNodePath(
          this.cooperationTypeTree,
          String(this.expertInformationObj.cooperation_type_value)
        )
        this.promotionLaunchData.cooperation_type_value = path || [String(this.promotionLaunchData.cooperation_type_value)]
      } else {
        this.$set(this.promotionLaunchData, 'cooperation_type_value', [])
      }
      this.infoLoading = false
    },

    // 查找节点路径，支持选中任意层级节点
    findNodePath(nodes, targetValue) {
      const search = (currentNodes, target, path = []) => {
        for (const node of currentNodes) {
          // 检查当前节点是否匹配
          if (node.value === target) {
            return [...path, node.value]
          }
          // 如果有子节点，继续搜索
          if (node.children) {
            const result = search(node.children, target, [...path, node.value])
            if (result) {
              return result
            }
          }
        }
        return null
      }
      return search(nodes, targetValue)
    },

    // 获取推广发布详情
    changeIsHotPush() {
      this.$set(this.promotionLaunchData, 'hot_code', '')
    },

    handleGetDetail(launchData) {
      const { workId, launchId, launchType } = launchData
      GetWorkLaunch({
        workId,
        launchId,
        launchType
      }).then(res => {
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          res_content.launch_no = res_content.launch_no ? res_content.launch_no : '待生成'
          res_content.launch_date_actual = this.parseTime(res_content.launch_date_actual)
          this.$set(this, 'promotionLaunchData', res_content)
          this.clearValidateForm()
        } else {
          this.$message.error(res_message)
        }
      }).finally(() => {
        this.loading = false
      })
    },

    getWorkBrandShop(launchData) {
      const { workId } = launchData
      GetWorkBrandShop({
        workId
      }).then(res => {
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          this.$set(this, 'shopList', res_content)
        } else {
          this.$message.error(res_message)
        }
      })
    },

    changeFileList(attach_urls) {
      this.$set(this.promotionLaunchData, 'attach_urls', attach_urls)
    },

    clearValidateForm() {
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
      })
    },

    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },

    submitApply() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          const formdata = this.deepClone(this.promotionLaunchData)
          formdata.is_virtual_publish_btn = this.isVirtualPublishBtn
          this.saveLoading = true
          SaveWorkLaunch({
            ...formdata
          }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '提交成功！'
              })
              this.drawerVisible = false
              this.$emit('handleEmitList')
            } else {
              this.$message.error(res.data.res_message)
            }
          }).finally(() => {
            this.saveLoading = false
          })
        } else {
          this.$message.warning('表格校验不通过')
        }
      })
    }
  }

}
</script>
