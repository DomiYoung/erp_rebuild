<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:55:09
 * @LastEditors: your name
 * @LastEditTime: 2022-11-07 13:57:59
-->
<template>
  <div class="form-container">
    <el-form
      ref="ruleForm"
      :model="ruleForm"
      :rules="rules"
      class="ruleForm"
      label-position="right"
      label-width="100px">
      <el-form-item label="活动名称" prop="name">
        <el-input v-trim v-model="ruleForm.name" style="width: 200px;"/>
      </el-form-item>
      <el-form-item label="活动类型">
        <el-select v-trim v-model="ruleForm.activity_type" placeholder="请选择活动类型" style="width: 200px;" @change="changeActivityType">
          <el-option v-for="item in activity_type_list" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
      </el-form-item>
      <!-- :default-time="['00:00:00', '23:59:59']" -->
      <el-form-item label="活动效期" prop="effectiveTimeRange">
        <el-date-picker
          v-trim
          v-model="ruleForm.effectiveTimeRange"
          :default-time="['00:00:00', '23:59:59']"
          format="yyyy-MM-dd HH:mm:ss"
          value-format="yyyy-MM-dd HH:mm:ss"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"/>
      </el-form-item>
      <el-form-item label="备注" prop="remarks">
        <el-input
          v-trim
          v-model="ruleForm.remarks"
          :rows="3"
          type="textarea"
          placeholder="请输入活动备注"
          style="width: 40%"/>
      </el-form-item>
      <el-form-item label="返佣商品" prop="activity_goods_type">
        <el-radio-group v-trim v-model="ruleForm.activity_goods_type" >
          <el-row >
            <el-col :span="12">
              <el-radio :label="0">全部</el-radio>
            </el-col>
            <el-col :span="12">
              <el-radio :label="1">部分</el-radio>
            </el-col>
          </el-row>
        </el-radio-group>
        <!-- <el-button v-if="ruleForm.id" @click="gotoProductPage" type="primary" size="small">选择商品</el-button> -->
      </el-form-item>
      <el-form-item label="适用客户" class="customer-container" prop="activity_customer_type">
        <div class="customer-el-radio-group custome-item-class">
          <el-radio-group v-trim v-model="ruleForm.activity_customer_type" @change="changeActivityCustomerType">
            <el-row >
              <el-col :span="12">
                <el-radio :label="0">全部</el-radio>
              </el-col>
              <el-col :span="12">
                <el-radio :label="1">部分</el-radio>
              </el-col>
            </el-row>
          </el-radio-group>
        </div>
        <div v-if="+ruleForm.activity_customer_type===1" class="customer-el-radio-group custome-item-class">
          <el-radio-group v-trim v-model="ruleForm.customer_id_type" @change="changeCustomerIdType">
            <el-row >
              <el-col :span="12">
                <el-radio :label="0">客户组</el-radio>
              </el-col>
              <el-col :span="12">
                <el-radio :label="1">客户</el-radio>
              </el-col>
            </el-row>
          </el-radio-group>
        </div>
        <div v-if="+ruleForm.activity_customer_type===1&&+ruleForm.customer_id_type===0" class="custome-item-class">
          <el-checkbox-group v-trim v-model="checkbox_customer_details">
            <el-checkbox v-for="item in customerGroupList" :label="item.id" :title="item.group_name" :key="item.id">{{ item.group_name }}</el-checkbox>
          </el-checkbox-group>
        </div>
        <div v-show="+ruleForm.activity_customer_type===1&&+ruleForm.customer_id_type===1" class="custome-item-class">
          <el-input
            v-popover:popover
            v-trim
            v-model="activityObjectNumWord"
            readonly
            placeholder="请选择客户"
            style="width:10%;"
          />
        </div>
      </el-form-item>
      <el-row v-if="ruleForm.activity_type==='1'">
        <el-form-item label="返佣维度" prop="return_dimension">
          <el-radio-group v-trim v-model="ruleForm.return_dimension" @change="clearfyRules">
            <el-row >
              <el-col :span="12">
                <el-radio :label="0">销量</el-radio>
              </el-col>
              <el-col :span="12">
                <el-radio :label="1">销售额（扣除退运费部分）</el-radio>
              </el-col>
            </el-row>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="返佣类型" prop="return_type">
          <el-radio-group v-trim v-model="ruleForm.return_type" @change="clearfyRules">
            <el-row >
              <el-col :span="12">
                <el-radio :label="0">固定金额</el-radio>
              </el-col>
              <el-col :span="12">
                <el-radio :label="1">比例</el-radio>
              </el-col>
            </el-row>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="返佣方式" prop="return_method">
          <el-radio-group v-trim v-model="ruleForm.return_method" @change="clearfyRules">
            <el-row >
              <el-col :span="12">
                <el-radio :label="0">每满返</el-radio>
              </el-col>
              <el-col :span="12">
                <el-radio :label="1">阶梯返</el-radio>
              </el-col>
            </el-row>
          </el-radio-group>
        </el-form-item>
      </el-row>
      <div v-if="ruleForm.activity_type==='1'">
        <el-form-item label="返佣规则" required>
          <div v-for="( item, index ) in ruleForm.rule_details" :key="index" class="rebateRules-container">
            <span class="margin-right-20">{{ +ruleForm.return_dimension===0?'销量满':'销售满' }}</span>
            <el-form-item
              ref="satisfy_num"
              :prop="'rule_details.'+index+'.satisfy_num'"
              :rules="[{ required: true, message: '请输入规则系数', trigger: ['blur'] },
                       {
                         validator: (rule, value, callback)=>{ checkSatisfyNum(rule, value, callback, index) }, //后面的这几个是传的自定义参数
                         trigger: 'blur'
                       }
            ]" >
              <el-input v-trim v-if="ruleForm.return_dimension<=0" v-model="item.satisfy_num" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入" style="width: 100px"/>
              <el-input v-trim v-else v-model="item.satisfy_num" placeholder="请输入" style="width: 100px" @keyup.native="item.satisfy_num = moneyLimitRule(item.satisfy_num)"/>
            </el-form-item>
            <span class="margin-left-20">{{ +ruleForm.return_dimension===0?'件':'元' }}</span>
            <span class="margin-right-20">返</span>
            <el-form-item
              ref="return_num"
              :prop="'rule_details.'+index+'.return_num'"
              :rules="{ required: true, message: '请输入返佣系数', trigger: ['blur'] }">
              <el-input v-trim v-if="ruleForm.return_type>0" v-model="item.return_num" onkeyup="if(value>100){value=100}else{value=value.replace(/[^\d]/g,'')}if(value.indexOf(0)==0){value=0}" placeholder="请输入" style="width: 100px"/>
              <el-input v-trim v-else v-model="item.return_num" placeholder="请输入" style="width: 100px" @keyup.native="item.return_num = moneyLimitRule(item.return_num)"/>
            </el-form-item>
            <span class="margin-left-20">{{ +ruleForm.return_type===0?'元':'%' }}</span>
            <span class="rebateRules-container-opt-button">
              <el-button v-if="ruleForm.return_method>0&&+index!==0" type="primary" icon="el-icon-close" @click="removeOneRules(index)"/>
              <el-button v-if="ruleForm.return_method>0&&+index===0" type="primary" icon="el-icon-plus" @click="addOneMoreRules"/>
            </span>
          </div>
        </el-form-item>
      </div>
      <div v-if="ruleForm.activity_type==='2'">
        <div v-for="( item, index ) in ruleForm.rule_details" :key="index" class="rebateRules-container">
          <el-form-item
            ref="return_num"
            :prop="'rule_details.'+index+'.return_num'"
            :rules="{ required: true, message: '请输入金额', trigger: ['blur'] }"
            label="退运费规则">
            <el-input v-trim v-model="item.return_num" placeholder="请输入" style="width: 100px" @keyup.native="item.return_num = moneyLimitRule(item.return_num)"/>
          </el-form-item>
          <span class="margin-left-20">元 / 件</span>
        </div>
      </div>
      <el-form-item>
        <el-button :loading="saveDraftLoading" type="primary" @click.native="handleSaveDraft">{{ ruleForm.id?'保存':'立即创建' }}</el-button>
        <el-button v-if="!ruleForm.id" icon="el-icon-circle-close" @click="clearForm('ruleForm',['activity_type'])">清空</el-button>
        <el-button v-if="ruleForm.id" icon="el-icon-circle-close" @click="cancelOpr">取消</el-button>
      </el-form-item>
    </el-form>
    <el-popover ref="popover" placement="right" title="选择活动客户" width="600" trigger="click">
      <el-container class="popoverContainer" style="height: 360px; border: 1px solid #eee">
        <el-aside class="popoverAside" style="width:280px;">
          <el-select
            v-trim
            ref="selectDom"
            v-model="customerDetail"
            :remote-method="remoteMethod"
            :loading="selectLoading"
            value-key="client_code"
            multiple
            filterable
            remote
            collapse-tags
            reserve-keyword
            clearable
            placeholder="请选择客户"
            style="width:90%;"
            @clear="setValueNull"
            @change="selectGetItem(2, $event)"
          >
            <el-option
              v-for="(item, index) in activityCustomerObjectList"
              :key="item.client_code"
              :label="item.client_username"
              :value="item">
              <span :title="item.client_username" style="float: left; width:240px; overflow: hidden; text-overflow:ellipsis">{{ item.client_username }}</span>
            </el-option>
          </el-select>
        </el-aside>
        <!-- <div class="split"></div> -->
        <el-container class="chooseContainer">
          <el-header class="chooseHeaderTip" height="20">
            <span>已选择{{ activityObjectNum }}个，最多选择20个客户</span>
          </el-header>
          <el-main>
            <span
              v-for="(item, index) in popoverChooseActivityObject"
              :key="index"
              class="chooseDataTag"
            >
              <el-tag closable @close="closeTag(3, item)">
                {{
                  item.client_username
                }}
              </el-tag>
            </span>
          </el-main>
        </el-container>
      </el-container>
    </el-popover>
  </div>
</template>

<script>
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from '@/api/common'
import {
  CreateOrEditTfxActivity, // 新建活动
  GetClientList, // 查询客户
  GetTfxActivityDetails
} from '@/api/taoDistribution/RebateActivityManagement'
import {
  GetTfxCustomerGroupList // 客商分组列表
} from '@/api/taoDistribution/CustomBusinessGroup'
import {
  GetCustomerInfoList // 获取列表
} from '@/api/taoDistribution/TaoDistributionCustomerManagement'
import {
  parseTime,
  amountFormat,
  validateIsEmpty,
  debounce
} from '@/utils/index'
export default {
  name: 'RebateActivityCreation',
  components: {
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      customerListQuery: { // 客户分组列表查询条件
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      customerListObjectQuery: { // 客户列表查询条件
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      ruleForm: {
        name: '',
        activity_goods_type: 0, // 返佣货品
        activity_customer_type: 0, // 返佣客户
        effectiveTimeRange: '',
        return_dimension: 0, // 返佣维度
        return_type: 0, // 返佣类型
        return_method: 0, // 返佣方式
        rule_details: [
          {
            satisfy_num: '',
            return_num: ''
          }
        ],
        customer_details: [],
        remarks: ''
      },
      rules: {
        name: [
          { required: true, message: '请输入活动名称', trigger: 'blur' }
        ],
        activity_type: [
          { required: true, message: '请选择活动类型', trigger: 'change' }
        ],
        effectiveTimeRange: [
          {
            type: 'array',
            required: true,
            trigger: 'change',
            validator: (rule, value, cb) => {
              if (!value) {
                cb(new Error('请选择活动效期开始日期'))
              }
              if (!this.ruleForm.effectiveTimeRange) {
                cb(new Error('请选择活动效期结束日期'))
              }
              cb()
            }
          }
        ],
        activity_goods_type: [
          { required: true, message: '请选择返佣货品类型', trigger: 'change' }
        ],
        activity_customer_type: [
          { required: true, message: '请选择返佣客户类型', trigger: 'change' }
        ],
        return_dimension: [
          { required: true, message: '请选择返佣维度', trigger: 'change' }
        ],
        return_type: [
          { required: true, message: '请选择返佣类型', trigger: 'change' }
        ],
        return_method: [
          { required: true, message: '请选择返佣方式', trigger: 'change' }
        ],
        fareRules: [
          { required: true, message: '请输入金额', trigger: 'blur' }
        ]
      },
      activity_type_list: [], // 活动类型下拉数据
      effectiveTimeRange: '', // 活动有效期范围
      customerGroupList: [], // 客户分组列表数据
      activityCustomerObjectList: [], // 客户数据
      activityObjectNumWord: '', // 部分选择客户对象字段
      popoverChooseActivityObject: [], // popover choose activity object
      selectLoading: false, // 客户选择的时候loading 状态
      customerDetail: [], // 客户下拉框查询
      checkbox_customer_details: [], // 复选框客户分组
      saveDraftLoading: false // 保存状态loading
      // fareRules: '', // 退运费规则
    }
  },
  computed: {
    activityObjectNum() {
      return this.popoverChooseActivityObject.length
    }
  },
  watch: {
    activityObjectNum: function(newVal, oldVal) {
      if (newVal === 0) {
        this.activityObjectNumWord = ''
        return
      }
      console.log(this.customerDetail)
      if (newVal > 20) {
        this.$message({
          message: '最多选择20个活动对象！'
        })
        const len = this.customerDetail.length
        this.customerDetail.splice(len - 1, 1)
        return
      }

      this.activityObjectNumWord = `已选择${newVal}个活动对象`
    }

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInitInfo()
    console.log(123)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.clearForm('ruleForm', ['activity_type'])
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {
    this.clearForm('ruleForm', ['activity_type'])
  },
  methods: {
    /**
         * @description: get init data
         * @param {type}
         * @return:
         */
    async getInitInfo(type) {
      // 活动类型
      await GetBaseDataByCodetype({ codetype: 'tfx_activity_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.activity_type_list = response.data.res_content
          this.$set(this.ruleForm, 'activity_type', response.data.res_content[0].value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询客户分组列表
      await this.getCustomerList()
      this.$route.query.active_id && await this.getDetail(this.$route.query.active_id)
    },
    /**
         * @description: 查询客户分组列表
         * @param {type}
         * @return {type}
         */
    getCustomerList() {
      const customerListQuery = Object.assign({}, this.customerListQuery)
      GetTfxCustomerGroupList(customerListQuery).then(res => {
        if (res.data.res_status_code == 0) {
          this.customerGroupList = res.data.res_content
          this.checkbox_customer_details = this.customerGroupList.map(item => item.id)
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
         * @description: 返佣客户 全部 部分切换
         * @param {type}
         * @return {type}
         */
    changeActivityCustomerType(val) {
      if (+val === 0) {
        // 切换成全部
        this.popoverChooseActivityObject = []
        this.checkbox_customer_details = []
      } else {
        // 切换成客户分组后 客户分组全部选中
        this.$set(this.ruleForm, 'customer_id_type', 0)
        this.checkbox_customer_details = this.customerGroupList.map(item => item.id)
      }
    },
    /**
         * @description: 返佣客户 客户组和客户切换
         * @param {type}
         * @return {type}
         */
    changeCustomerIdType(val) {
      if (+val === 0) {
        // 切换成客户分组后 客户分组全部选中
        this.checkbox_customer_details = this.customerGroupList.map(item => item.id)
        this.popoverChooseActivityObject = []
      } else {
        this.checkbox_customer_details = []
      }
    },
    /**
         * @description: 查询客户列表
         * @param {type}
         * @return {type}
         */
    getCustomerObjectList(queryObj) {
      GetClientList(queryObj).then(res => {
        if (res.data.res_status_code == 0) {
          this.activityCustomerObjectList = JSON.parse(JSON.stringify(res.data.res_content))
          this.customerDetail.forEach(item => {
            this.$refs.selectDom.cachedOptions.push({
              currentLabel: item.client_username,
              currentValue: {
                client_code: item.client_code,
                client_username: item.client_username
              },
              label: item.client_username,
              value: {
                client_code: item.client_code,
                client_username: item.client_username
              }
            })
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
         * @description: 远程搜索
         * @param query {String} query 搜索条件
         * @return:
         */
    remoteMethod(query) {
      if (query === '') return
      const queryObj = {
        client_username: query
      }
      debounce(this.getCustomerObjectList(queryObj), 500)
    },
    /**
         * @description:
         * @param {type}
         * @return {type}
         */
    selectGetItem(type, item) {
      this.popoverChooseActivityObject = item
    },
    /**
         * @description: // 清空值 clear the input field
         * @param {type}
         * @return:
         */
    setValueNull() {
      this.activityObjectList = []
    },
    /**
         * @description:
         * @param {type}
         * @return {type}
         */
    closeTag(type, val) {
      if (+type === 3) {
        const { client_code } = val
        const filterIdArr = this.popoverChooseActivityObject.filter(
          (item) => item.client_code !== client_code
        )
        this.popoverChooseActivityObject = filterIdArr
        this.customerDetail = filterIdArr
      }
    },
    /**
         * @description: clear form
         * @param formRef {type}
         * @param excludeFields
         * @return:
         */
    clearForm: function(formRef, ...excludeFields) {
      this.$refs[formRef].resetFields()
      // this.$set(this.ruleForm, 'activity_type', '1');
      this.clearfyRules()
      // this.$refs[formRef].clearValidate();
      // let obj1 = this.$data;
      // let obj2 = this.$options.data.call(this);
      // if (!excludeFields || excludeFields.length === 0) {
      //     excludeFields = ["rules"];
      // }
      // for (let attrName in obj1) {
      //     if (excludeFields && excludeFields.includes(attrName)) {
      //         continue;
      //     }
      //     obj1[attrName] = obj2[attrName];
      // }
    },
    /**
         * @description: 动态循环校验
         * @param {type}
         * @return {type}
         */
    checkSatisfyNum(rule, values, callback, index) {
      const rule_details = this.ruleForm.rule_details
      const len = rule_details.length
      if (len < 2) {
        return callback()
      }
      // 处理第一位
      if (index == 0) {
        if (values >= rule_details[1]) {
          return callback(new Error('请输入正确的规则系数'))
        } else {
          return callback()
        }
      }
      if (index > 0 && index + 1 < len) {
        this.$nextTick(() => {
          if (
            (+values > +rule_details[index - 1]['satisfy_num'] && +values < +rule_details[index + 1]['satisfy_num']) || // 大于前一个小于后一个
                    (!rule_details[index + 1]['satisfy_num'] && !rule_details[index - 1]['satisfy_num']) || // 前一个后一个 同时为空
                    (!rule_details[index + 1]['satisfy_num'] && +rule_details[index - 1]['satisfy_num'] < +values) || // 后一个为空 同时前一个小于当前
                    (!rule_details[index - 1]['satisfy_num'] && +rule_details[index + 1]['satisfy_num'] > +values) // 前一个为空 同时后一个大于当前
          ) {
            return callback()
          } else {
            return callback(new Error('请输入正确的规则系数'))
          }
        })
      }
      // 处理末尾位
      if (index + 1 >= len) {
        console.log(+values > +rule_details[index - 1]['satisfy_num'])
        if (+values > +rule_details[index - 1]['satisfy_num']) {
          return callback()
        } else {
          return callback(new Error('请输入正确的规则系数'))
        }
      }
    },
    /**
         * @description: 保存
         * @param {type}
         * @return {type}
         */
    handleSaveDraft() {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        const ruleForm = Object.assign({}, this.ruleForm)
        // 活动开始开始时间，活动开始结束时间
        if (ruleForm.effectiveTimeRange && ruleForm.effectiveTimeRange.length > 0) {
          ruleForm.start_validity_date = ruleForm.effectiveTimeRange[0]
          ruleForm.end_validity_date = ruleForm.effectiveTimeRange[1]
        }
        const params = {
          ...ruleForm,
          customer_details: ruleForm.customer_id_type > 0 ? this.popoverChooseActivityObject.map(item => this.ruleForm.id ? item.client_code : item.id) : this.checkbox_customer_details
        }
        if (ruleForm.activity_customer_type > 0 && params.customer_details.length <= 0) {
          this.$message({
            type: 'warning',
            message: '请选择适用客户！'
          })
          return
        }
        this.saveDraftLoading = true
        CreateOrEditTfxActivity(params).then((response) => {
          this.saveDraftLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            if (this.ruleForm.id || this.ruleForm.activity_goods_type < 1) {
              this.cancelOpr()
            } else {
              this.$router.push({
                path: 'tfxActivityProducts',
                query: {
                  active_id: response.data.res_content,
                  return_dimension: ruleForm.return_dimension, // 维度
                  activity_type: ruleForm.activity_type, // 类型
                  activity_goods_type: ruleForm.activity_goods_type // 商品类型
                }
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
         * @description: 新增一条返佣规则
         * @param {type}
         * @return {type}
         */
    addOneMoreRules() {
      const rule_details = this.ruleForm.rule_details
      if (rule_details.length >= 5) {
        this.$message({
          type: 'warning',
          message: '最多创建5条规则'
        })
        return
      }
      rule_details.push({
        satisfy_num: '',
        return_num: ''
      })
    },
    /**
         * @description: 删除当前返佣规则
         * @param {type}
         * @return {type}
         */
    removeOneRules(index) {
      const rule_details = this.ruleForm.rule_details
      rule_details.splice(index, 1)
    },
    /**
         * @description: 修改活动类型
         * @param {type}
         * @return {type}
         */
    changeActivityType() {
      if (!this.ruleForm.activity_type) {
        return
      }
      this.clearfyParams()
    },
    /**
         * @description: 清除当前返佣维度 返佣类型 返佣方式
         * @param {type}
         * @return {type}
         */
    clearfyParams() {
      this.$set(this.ruleForm, 'activity_customer_type', 0)
      this.$set(this.ruleForm, 'activity_goods_type', 0)
      this.$set(this.ruleForm, 'effectiveTimeRange', '')
      this.$set(this.ruleForm, 'remarks', '')
      this.$set(this.ruleForm, 'return_dimension', 0)
      this.$set(this.ruleForm, 'return_type', 0)
      this.$set(this.ruleForm, 'return_method', 0)
      this.$set(this.ruleForm, 'customer_details', [])
      this.$set(this.ruleForm, 'fareRules', '')
      this.clearfyRules()
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },
    /**
         * @description: 清除当前返佣规则
         * @param {type}
         * @return {type}
         */
    clearfyRules() {
      this.$set(this.ruleForm, 'rule_details', [{
        satisfy_num: '',
        return_num: ''
      }])
      // this.$nextTick(()=>{
      //     console.log(this.$refs)
      //     this.$refs['satisfy_num'][0].clearValidate();
      //     this.$refs['return_num'][0].clearValidate();
      // });
    },
    /**
         * @description: 跳转到商品选择界面
         * @param {type}
         * @return {type}
         */
    gotoProductPage() {
      this.$router.push({
        path: 'tfxActivityProducts',
        query: {
          active_id: this.ruleForm.id,
          return_dimension: this.ruleForm.return_dimension, // 维度
          activity_type: this.ruleForm.activity_type, // 类型
          activity_goods_type: this.ruleForm.activity_goods_type // 商品类型
        }
      })
    },
    /**
         * @description: 请求详情
         * @param {type}
         * @return {type}
         */
    getDetail(id, offset) {
      const loading = this.$loading({
        lock: true,
        text: '加载中...',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      GetTfxActivityDetails({ offset: 0, active_id: id }).then(response => {
        loading.close()
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          this.ruleForm = res_content.data
          this.$set(this.ruleForm, 'effectiveTimeRange', [res_content.data.start_validity_date.replace(/T/, ' '), res_content.data.end_validity_date.replace(/T/, ' ')])
          this.ruleForm.customer_id_type > 0 && res_content.data.active_customers && (this.popoverChooseActivityObject = res_content.data.active_customers.map(item => {
            return {
              client_code: item.customer_id,
              client_username: item.customer_name,
              id: item.id
            }
          }))

          this.ruleForm.customer_id_type === 0 && res_content.data.active_customers && (this.checkbox_customer_details = res_content.data.active_customers.map(item => item.customer_id))
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 金额正则限制 只能输入整数 或者小数点后两位
         * @param {type}
         * @return {type}
         */
    moneyLimitRule(num) {
      var str = num
      var len1 = str.substr(0, 1)
      var len2 = str.substr(1, 1)
      // 如果第一位是0，第二位不是点，就用数字把点替换掉
      if (str.length > 1 && len1 == 0 && len2 != '.') {
        str = str.substr(1, 1)
      }
      // 第一位不能是.
      if (len1 == '.') {
        str = ''
      }
      // 限制只能输入一个小数点
      if (str.indexOf('.') != -1) {
        var str_ = str.substr(str.indexOf('.') + 1)
        if (str_.indexOf('.') != -1) {
          str = str.substr(0, str.indexOf('.') + str_.indexOf('.') + 1)
        }
      }
      // 正则替换
      str = str.replace(/[^\d^\.]+/g, '') // 保留数字和小数点
      str = str.replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3') // 小数点后只能输两位
      return str
    },
    /**
         * @description: 取消活动修改
         * @param {*}
         * @return {*}
         */
    cancelOpr() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'rebateActivityManagement',
        query: {
          t: +new Date()
        }
      })
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    /deep/ .el-form-item--mini .el-form-item__label, /deep/ .el-form-item--mini .el-form-item__content {
        line-height: 28px;
    }
    .margin-left-20 {
        margin-left: 20px;
    }
    .margin-right-20 {
        margin-right: 20px;
    }
    .form-container {
        padding: 20px 0;
        /deep/ .el-radio-group {
            width: 20%;
        }
    }
    .rebateRules-container {
        margin-bottom: 20px;
        .rebateRules-container-opt-button {
            margin-left: 40px;
        }
        /deep/ .el-form-item--mini {
            display: inline-block;
        }
    }
    .customer-container {
        /deep/ .el-form-item__content {
            & .custome-item-class:not(:first-child) {
                margin-top: 10px;
            }
        }
    }
    .popoverContainer {
        padding: 14px;
    }
    .split {
        position: relative;
        vertical-align: middle;
        &::after {
            content: "";
            width: 1px;
            height: 80%;
            position: absolute;
            background: -webkit-linear-gradient(right, #666, #eee);
            background: -o-linear-gradient(left, #666, #eee);
            background: -moz-linear-gradient(left, #666, #eee);
            background: linear-gradient(to left, #666, #eee);
        }
    }
    .chooseDataTag {
        display: block;
        padding: 4px;
    }
    .custome-item-class {
        /deep/ .el-checkbox-group {
            width: 60%;
            .el-checkbox {
                width: 20%;
                // min-width: 20%; // 加入这两个后每个item的宽度就生效了
                // max-width: 20%; // 加入这两个后每个item的宽度就生效了
                .el-checkbox__label {
                    width: 200px;
                    vertical-align: middle;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
            }
        }
    }

</style>
