<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button
                    size="mini"
                    class="hasIcon-btn color333"
                    type="default"
                    icon="el-icon-back"
                    @click="handleCloseCurrentPage">返回</el-button>
                  <!-- 类似于保存 -->
                  <el-button
                    v-waves
                    v-if="+flagType !== 3"
                    :loading="submitLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleStartSubmit">保存并启用</el-button>
                  <el-button
                    v-if="+flagType == 3"
                    icon="el-icon-edit"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleEdit">去编辑</el-button>
                  <!-- 同等于表格中的关闭 -->
                  <el-button
                    v-waves
                    v-if="+flagType === 3 && !rulesStatus"
                    :loading="stopLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleStopListBtn">关闭</el-button>
                  <!-- 同等于表格中的启用 -->
                  <el-button
                    v-waves
                    v-if="+flagType === 3 && rulesStatus"
                    :loading="startLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleStartListBtn">启用</el-button>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw pd10">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <p class="brder_top"></p>
              <el-form
                ref="formSlots"
                :rules="rules"
                :model="formdata"
                :disabled="disabled"
                label-width="110px"
                class="form">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="标签类型" prop="target_type">
                      <el-select
                        v-model="formdata.target_type"
                        filterable
                        placeholder="标签类型"
                        style="width:100%;"
                        @change="handleSignType">
                        <el-option
                          v-for="item in baseInfo.sales_rules_target_type"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="适用店铺" prop="shops_arr">
                      <el-select
                        v-model="formdata.shops_arr"
                        multiple
                        filterable
                        clearable
                        placeholder="适用店铺(可多选)"
                        style="width:100%;">
                        <el-option
                          v-for="item in shopAllList"
                          :key="item.Key"
                          :label="item.Value"
                          :value="item.Key" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="规则生效时间" prop="to_date">
                      <el-date-picker
                        v-model="formdata.from_date"
                        :picker-options="pickerOptions"
                        :clearable="false"
                        value-format="yyyy-MM-dd"
                        style="width: 200px;vertical-align: middle;"
                        type="date"
                        class="filter-item"
                        placeholder="生效开始时间"
                        @change="startChange" />
                      <el-date-picker
                        v-model="formdata.to_date"
                        :picker-options="pickerOptionsEnd"
                        value-format="yyyy-MM-dd"
                        style="width: 200px;vertical-align: middle;"
                        type="date"
                        class="filter-item"
                        placeholder="生效结束时间" />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="12">
                    <el-form-item label="规则备注" prop="remark">
                      <el-input :rows="2" v-model.trim="formdata.remark" type="textarea" clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <p class="brder_title"></p>
                <!-- 添加按钮 -->
                <p class="addBut">
                  <el-button
                    v-waves
                    v-if="+flagType === 1"
                    class="filter-item"
                    type="primary"
                    icon="el-icon-plus"
                    @click="handleAdd">新增</el-button>
                </p>
                <el-row v-for="(item, index) in rules_list" :key="index" :gutter="10">
                  <el-col :span="12">
                    <el-form-item :label="`${index + 1}.   适用商品`" prop="wdt_spec_no">
                      <el-select
                        v-model="item.wdt_spec_no"
                        :remote-method="remoteMethod"
                        :loading="selectLoading"
                        popper-class="my-popper"
                        filterable
                        clearable
                        remote
                        placeholder="请输入商品编码或名称"
                        class="filter-item "
                        style="width:100%;"
                        @keyup.enter.native="handleFilter">
                        <el-option
                          v-for="item in allSpecsList"
                          :key="item.Key"
                          :label="item.Value"
                          :value="item.Key" />
                        <p v-if="allSpecsList.length === 50" class="select_tip">默认只展示前50条数据</p>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="7">
                    <el-form-item label="销售单价" prop="from_amount">
                      <el-input
                        v-model.trim="item.from_amount"
                        onkeyup="this.value=this.value.replace(/[^0-9.-]/g,'').replace(/(\..*)\./g, '$1')"
                        placeholder="销售单价起"
                        class="filter-item"
                        style="width: 110px;"
                        clearable />
                      <span>至</span>
                      <el-input
                        v-model.trim="item.to_amount"
                        onkeyup="this.value=this.value.replace(/[^0-9.-]/g,'').replace(/(\..*)\./g, '$1')"
                        placeholder="销售单价止"
                        class="filter-item"
                        style="width: 110px;"
                        clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="1" class="elcol">
                    <el-button
                      v-waves
                      v-if="+flagType === 1 && index > 0"
                      class="filter-item"
                      type="danger"
                      @click="handleDelete(index)">删除</el-button>
                  </el-col>
                </el-row>
              </el-form>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <!-- 校验弹框 -->
      <PromptCom ref="PromptCom" :check-sale-rule-list="checkSaleRuleList" @submit="handleSubmit"/>
    </div>

  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import PromptCom from './components/PromptCom.vue'
import { GetAllShops } from '@/api/storeWarehouseLogisticsRelationship'
import { InsertSaleRuleList, UpdateSaleRuleByRuleNo, StopSaleRuleByRuleNo, GetSaleRuleInfoByRuleNo, CheckSaleRuleInfoByList, GetAllSpecs } from '@/api/systemApi/SalesRulesConfig.js'
import { GetBaseData } from '@/api/common'
import _ from 'lodash'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    PromptCom
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        from_date: this.$moment().format('YYYY-MM-DD'),
        to_date: '',
        shops_arr: '',
        target_type: '1'
      },
      selectLoading: false,
      loading: false,
      checkSaleRuleList: [],
      rules: {
        target_type: [{ required: true, message: '请选择标签类型', trigger: ['blur', 'change'] }]
      },
      pickerOptions: {
        disabledDate(time) {
          const today = new Date()
          return time.getTime() < today.setHours(0, 0, 0, 0)
        }
      },
      pickerOptionsEnd: {
        disabledDate: time => {
          const startDate = this.formdata.from_date ? this.$moment(this.formdata.from_date).startOf('day') : null
          const selectedDate = this.$moment(time).startOf('day')
          return startDate && selectedDate.isBefore(startDate)
        } },
      backUrl: this.$route.query.backUrl,
      detailId: this.$route.query.id,
      rulesStatus: '',
      flagType: this.$route.query.type,
      disabled: +this.$route.query.type === 3,
      baseInfo: {},
      submitLoading: false,
      startLoading: false,
      stopLoading: false,
      allSpecsList: [],
      shopAllList: [],
      rules_list: [
        {
          wdt_spec_no: '',
          from_amount: '',
          to_amount: ''
        }
      ]
    }
  },
  created() {
    this.getBaseData()
    this.getAllShops()
    if (+this.flagType !== 1) {
      this.getInfo()
    }
    const timestamp = Date.parse('2099-12-31')
    this.formdata.to_date = new Date(timestamp)
  },
  methods: {
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getBaseData() {
      GetBaseData({
        codetypes: 'sales_rules_target_type'
      }).then(response => {
        if (response.data.res_status_code === '0') {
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
     * @description: 获取详情
     * @param {type}
     * @return {type}
     */
    getInfo() {
      this.loading = true
      const params = {
        rules_no: this.$route.query.id
      }
      GetSaleRuleInfoByRuleNo(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.formdata = res.data.res_content
          this.rules_list = res.data.res_content.rules_list
          this.rulesStatus = res.data.res_content.deleted_value
          this.remoteMethod(this.rules_list[0].wdt_spec_no)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.loading = false
      })
    },

    /**
     * @description: 获取店铺下拉数据
     * @param {type}
     * @return {type}
     */
    getAllShops() {
      GetAllShops().then(res => {
        if (+res.data.res_status_code === 0) {
          this.shopAllList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 添加
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.rules_list.push({
        wdt_spec_no: '',
        from_amount: this.formdata.target_type === '1' ? '0' : '',
        to_amount: ''
      })
    },

    /**
     * @description: 删除
     * @param {type}
     * @return {type}
     */
    handleDelete(index) {
      this.rules_list = this.rules_list.filter((item, idx) => idx !== index)
    },

    /**
     * @description: 获取推广商品下拉数据源
     * @param {type}
     * @return {type}
     */
    remoteMethod(query) {
      if (query && query.length > 2) {
        this.debounce(query)
      } else {
        this.allSpecsList = []
      }
    },
    debounce: _.debounce(async function(query) {
      try {
        this.selectLoading = true
        const res = await GetAllSpecs({ input_value: query })
        if (+res.data.res_status_code === 0) {
          this.allSpecsList = res.data.res_content
          this.selectLoading = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),
    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            // 校验1---判断结束时间
            if (!this.formdata.to_date) {
              this.$message.error('请录入规则生效时间!')
              return false
            }
            // 校验2---判断商品是否为空
            const testFormDataCp = Object.assign({}, this.formdata)
            const status = this.rules_list.every(v => v.wdt_spec_no)
            if (!status) {
              this.$message.error('适用商品不能为空，请选择规则适用商品!')
              return false
            }
            // 校验3---根据商品编码判断商品是否重复
            const obj = {}
            const setList = this.rules_list.reduce((cur, next) => {
              obj[next.wdt_spec_no] ? '' : obj[next.wdt_spec_no] = true && cur.push(next)
              return cur
            }, [])
            if (setList.length !== this.rules_list.length) {
              this.$message.error('相同商品不可重复添加!')
              return false
            }
            // 必填校验
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 标签类型
     * @param {type}
     * @return {type}
     */
    handleSignType(val) {
      // 之前的数据根据标签类型初始化数据
      this.rules_list.forEach((item) => {
        item.from_amount = val === '1' ? '0' : ''
        item.to_amount = ''
      })
      this.formdata.to_date = ''
      // 新增最大生效结束时间
      if (val === '1') {
        const timestamp = Date.parse('2099-12-31')
        this.formdata.to_date = new Date(timestamp)
      }
    },

    /**
     * @description: 返回
     * @param {type}
     * @return {type}
     */
    handleCloseCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'salesRulesConfig',
        query: {
          t: +new Date()
        }
      })
    },

    /**
     * @description: 时间处理
     * @param {type}
     * @return {type}
     */
    startChange(val) {
      if (!this.formdata.to_date) return
      const date1 = parseInt(val.replace(/-/g, ''))
      const date2 = this.formdata.to_date.includes('T') ? parseInt(this.formdata.to_date.split('T')[0].replace(/-/g, '')) : this.formdata.to_date.replace(/-/g, '')
      if (date1 > date2) {
        this.formdata.to_date = ''
      }
    },

    /**
     * @description: 返回
     * @param {type}
     * @return {type}
     */
    /**
     * @description: 启用操作
     * @param {type}
     * @return {type}
     */
    handleStartSubmit(type) {
      this.slotsFormValidate().then(async() => {
        // 处理默认最大生效结束时间
        if (String(this.formdata.to_date).includes('GMT+0800')) {
          this.formdata.to_date = parseTime(this.formdata.to_date, '{y}-{m}-{d}')
        }
        // 入参
        const params = {
          ...this.formdata,
          rules_list: this.rules_list
        }
        // 校验接口----判断新增数据是否与已开启的商品规则重复
        const res = await CheckSaleRuleInfoByList(params)
        if (+res.data.res_status_code === 0 && res.data.res_content.length > 0) {
          // 存在---弹框提示用户进行选择
          this.checkSaleRuleList = res.data.res_content
          this.$nextTick(() => {
            this.$refs.PromptCom.openHandle()
          })
        } else {
          this.submit()
        }
      })
    },

    /**
     * @description: 保存/编辑方法
     * @param {type}
     * @return {type}
     */
    submit() {
      const params = {
        ...this.formdata,
        rules_list: this.rules_list
      }
      // 不存在----进行保存并启用
      this.submitLoading = true
      // 根据路由信息判断新增还是编辑
      if (+this.flagType !== 1) {
        params.rules_no = this.$route.query.id
      }
      // 调用---新增、编辑接口
      const API = [InsertSaleRuleList, UpdateSaleRuleByRuleNo]
      API[+this.flagType === 1 ? 0 : 1](params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('操作成功！')
          this.handleCloseCurrentPage()
        }
      }).finally(() => {
        this.submitLoading = false
      })
    },

    /**
     * @description: 校验弹框的确认
     * @param {type}
     * @return {type}
     */
    handleSubmit() {
      this.submit()
    },

    /**
     * @description: 启禁用按钮：直接更新按钮
     * @param {type}
     * @return {type}
     */
    async handleStartListBtn(type) {
      const param = {
        ...this.formdata,
        rules_list: this.rules_list
      }
      // 校验接口----判断新增数据是否与已开启的商品规则重复
      const res = await CheckSaleRuleInfoByList(param)
      if (res.data.res_content.length > 0) {
        // 存在---弹框提示用户进行选择
        this.checkSaleRuleList = res.data.res_content
        this.$nextTick(() => {
          this.$refs.PromptCom.openHandle()
        })
      } else {
        this.submit()
      }
    },

    /**
     * @description: 禁用按钮
     * @param {type}
     * @return {type}
     */
    handleStopListBtn() {
      this.stopLoading = true
      const params = {
        rules_no: this.$route.query.id
      }
      StopSaleRuleByRuleNo(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('操作成功！')
          this.handleCloseCurrentPage()
        }
      }).finally(() => {
        this.stopLoading = false
      })
    },
    /**
     * @description: 去编辑
     * @param {type}
     * @return {type}
     */
    handleEdit() {
      this.$router.push({
        name: 'salesRulesConfigDetail',
        query: {
          backUrl: this.backUrl,
          type: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>

.addBut {
  float: right;
  margin-top: -30px;
}

.elcol {
  margin-left: -20px;
}

.index {
  margin-right: 5px;
}

.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  padding: 10px;
  position: relative;
}

.brder_title::before {
  content: "规则条件配置";
  position: absolute;
  top: -10px;
  left: 7%;
  transform: translateX(-50%);
  background-color: white;
  padding: 0 10px;
}

.brder_top {
  border-top: 1px solid rgba(170, 170, 170, 1);
  padding: 10px;
  position: relative;
}

.brder_top::before {
  content: "规则通用信息";
  position: absolute;
  top: -10px;
  left: 7%;
  transform: translateX(-50%);
  background-color: white;
  padding: 0 10px;
}

.top {
  margin-top: -25px;
  margin-bottom: 5px;
}

.form {
  margin-top: 15px;

}
/deep/ .form {
  .el-form-item--mini .el-form-item__content, .el-form-item--mini .el-form-item__label {
    line-height: 28px;
  }
}

</style>
<style lang='scss'>
.my-popper  {
    max-width: 1000px !important;
  }

.select_tip {
  display: flex;
  justify-content: center;
  font-size: 12px;
  margin-top: 5px;
  margin-bottom: 0px;
  color: #C0C4CC;
}

</style>
