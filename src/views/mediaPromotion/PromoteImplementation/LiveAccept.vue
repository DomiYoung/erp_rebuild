<!-- 直播验收 -->
<template>
  <div>
    <!-- 直播推广验收 -->
    <el-drawer :title="title" :append-to-body="true" :close-on-click-modal="false" :wrapper-closable="false" :visible.sync="dialogFormVisible" size="1200px" direction="rtl">
      <div class="allaccept">
        <el-form ref="send" :model="formdata" class="container" label-position="top">
          <div>
            <div class="allcontent">
              <div class="title_wrapper">
                <div class="topcon">
                  <div class="tleft">
                    <RedHead
                      :name="formdata.acceptObj.celeb_nickname"
                      :type="formdata.acceptObj.celeb_type"
                      :type-name="formdata.acceptObj.celeb_type_name"
                      :avatar-url="formdata.acceptObj.celeb_pic"
                    />
                  </div>
                  <div class="tcon">
                    <div>
                      <div class="pictureText">
                        <img
                          :src="BASE_CDN_API+formdata.acceptObj.plateform_icon"
                          :title="formdata.acceptObj.plateform_name"
                          class="image"
                        />
                        <span style="font-size: 12px;font-weight: bold;">{{ formdata.acceptObj.work_type_name }}—{{ formdata.acceptObj.promote_type_name }}/{{ formdata.acceptObj.has_link }}</span>
                        <span style="font-size:12px;color:#585858;">{{ formdata.acceptObj.create_user }}</span>
                      </div>
                      <div class="more_goods">
                        <el-popover :open-delay="500" placement="top-start" title="商品信息" width="320" trigger="hover">
                          <div class="fz-s">
                            <div v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1}，${a.goods_name}` }}</div>
                          </div>
                          <div slot="reference" class="goods_info ellipsis2 fz-s">
                            <span v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1},${a.goods_name}` }} </span>
                          </div>
                        </el-popover>
                      </div>
                    </div>
                  </div>
                  <div class="tright">
                    <div>
                      <div class="bold">
                        <span class="red94 fz-l bold">
                          <span v-if="formdata.acceptObj.can_watch_cost">¥{{ amountFormat(formdata.acceptObj.cost) }}</span>
                          <span v-else>****</span>
                        </span>
                      </div>
                      <div style="text-align:right">
                        <span v-if="formdata.acceptObj.commission_rate" class="fz-m">佣金<span style="color:#E6A23C;">{{ rideClac(Number(formdata.acceptObj.commission_rate),100) }}%</span></span>
                        <!-- <span class="fz-s">{{formdata.acceptObj.publish_time}}</span> -->
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="bomcon">
                <div style="padding-bottom: 10px;">
                  <span>直播数据</span>
                </div>
                <el-row :gutter="10">
                  <el-col :span="5">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请填写直播时间', trigger: 'change'}
                      ]"
                      label="直播时间"
                      prop="live_date">
                      <el-date-picker v-trim :disabled="flagDetail||formdata.acceptObj.check_status=='30'" v-model="formdata.live_date" style="width:100%;" type="datetime" value-format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期及时间"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请填写观看人数', trigger: 'blur'}
                      ]"
                      label="观看人数"
                      prop="audience_number">
                      <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.audience_number" placeholder="填入数字"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请填写在线人数', trigger: 'blur'}
                      ]"
                      label="同时在线人数"
                      prop="online_number">
                      <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.online_number" placeholder="填入数字"/>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="formdata.dhshow_flag" :span="4">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请选择店铺平台', trigger: ['blur','change']}
                      ]"
                      prop="platform"
                      label="店铺平台"
                      label-width="80px">
                      <el-select
                        v-trim
                        :disabled="flagDetail"
                        v-model="formdata.platform"
                        placeholder="店铺平台"
                        style="width:100%;"
                        @change="handlePlatformChange($event,formdata)" >
                        <el-option v-for="item in baseInfo.CelebrPromotePlatform" :key="item.value" :label="item.name" :value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="formdata.dhshow_flag" :span="6">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请选择带货账号', trigger: ['blur','change']}
                      ]"
                      prop="daihuo_id"
                      label="带货账号"
                      label-width="80px">
                      <span slot="label" class="w100">
                        <span>带货账号</span>
                        <span v-if="!flagDetail" style="cursor:pointer;color:#409EFF;" class="fr" @click="handleAddAccount(formdata)">直接创建</span>
                      </span>
                      <el-select
                        v-trim
                        :disabled="flagDetail&&!checkPermissionByMeta('media_dhAccountManage',$route.meta.page_functions)=='9'"
                        v-model="formdata.daihuo_id"
                        :placeholder="formdata.cargoPlatform&&formdata.cargoPlatform.length>1?'请选择平台带货账号':'创建或关联匹配带货账号'"
                        style="width:87%;" >
                        <el-option v-for="item in formdata.cargoPlatform" :key="item.daihuo_id" :label="`${item.daihuo_nickname}(${item.daihuo_account})`" :value="item.daihuo_id" />
                      </el-select>
                      <el-button :disabled="flagDetail&&!checkPermissionByMeta('media_dhAccountManage',$route.meta.page_functions)=='9'" style="padding: 6px 6px;" icon="el-icon-more" @click="handleChangeMore(formdata)"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="13">
                    <el-form-item label="备注">
                      <el-input v-trim :disabled="flagDetail" :rows="1" v-model="formdata.memo" type="textarea" placeholder="选填"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="3">
                    <el-form-item label="总销售金额">
                      <span slot="label">
                        总销售金额
                        <!-- <el-tooltip class="item" effect="dark" content="录入商品的实际销售金额之和" placement="top-start">
                                                <i class="el-icon-info"></i>
                                              </el-tooltip> -->
                      </span>
                      <span style="line-height: 28px;">{{ amountFormat(formdata.total_sale_amount) }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item label="总销售利润">
                      <span slot="label">
                        总销售利润
                        <!-- <el-tooltip class="item" effect="dark" content="录入商品的销售利润之和" placement="top-start">
                                              <i class="el-icon-info"></i>
                                            </el-tooltip> -->
                      </span>
                      <span style="line-height: 28px;">{{ amountFormat(formdata.total_sale_profit) }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item label="实际利润">
                      <span slot="label">
                        实际利润
                        <el-tooltip class="item" effect="light" content="总销售利润-坑位费" placement="top-start">
                          <i class="el-icon-warning-outline"></i>
                        </el-tooltip>
                      </span>
                      <span style="line-height: 28px;">{{ amountFormat(formdata.total_profit_loss) }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="2">
                    <el-form-item label="ROI">
                      <span slot="label">
                        ROI
                        <el-tooltip class="item" effect="light" content="总销售金额/（主播总佣金+坑位费）" placement="top-start">
                          <i class="el-icon-warning-outline"></i>
                        </el-tooltip>
                      </span>
                      <span style="line-height: 28px;">{{ amountFormat(formdata.total_roi) }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="3">
                    <el-form-item label="红人总佣金">
                      <span slot="label">
                        红人总佣金
                        <!-- <el-tooltip class="item" effect="dark" content="录入商品的(主播佣金*销售数量)之和" placement="top-start">
                                              <i class="el-icon-info"></i>
                                            </el-tooltip> -->
                      </span>
                      <span style="line-height: 28px;">{{ amountFormat(formdata.total_live_amount) }}</span>
                    </el-form-item>
                  </el-col>
                  <!-- <el-col :span="3">
                                        <el-form-item label="平台热门费用" prop="platform_hot_cost">
                                            <el-input :disabled="flagDetail" @change="handleClacRoi" @keyup.native="handleKeyUp($event)" v-trim v-model="formdata.platform_hot_cost" placeholder="选填"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3">
                                        <el-form-item label="费用说明" prop="cost_explain">
                                            <el-input :disabled="flagDetail" v-trim v-model="formdata.cost_explain" placeholder="选填"></el-input>
                                        </el-form-item>
                                    </el-col> -->
                </el-row>
                <el-row>
                  <el-col :span="24">
                    <el-form-item
                      :rules="[
                        {required: true, message: '请上传直播截图', trigger: 'change'}
                      ]"
                      label="直播截图"
                      prop="img_uris">
                      <UploadFile :is-allow="!flagDetail" :files="formdata.img_uris" :accepted-files="'.jpg,.gif,.png,'" :max-files="9999" :disabled="true" @changeFile="changeFile"/>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>

            </div>
          </div>
          <!-- 商品数据 -->
          <div v-if="formdata.acceptObj.check_status !== 10">
            <el-divider/>
            <div class="goodsData">
              <div class="goodtitle">
                <span>商品数据</span>
                <el-button v-if="!flagDetail" type="primary" @click="handleExcelImport">excel导入</el-button>
              </div>
              <div v-for="(item,index) in formdata.cost_and_sale" :key="index" class="goodcon">
                <!-- 单个 -->
                <div class="goodcontit">
                  {{ item.oak_spec_name }}
                </div>
                <div class="goodconAl">
                  <div class="conal1">
                    <div class="a1">单品信息</div>
                    <div class="a2">
                      <div class="firstLine">C店零售价</div>
                      <div class="secondLine">
                        {{ item.retail_price?amountFormat(item.retail_price):'-' }}
                      </div>
                    </div>
                    <div class="a3">
                      <div class="firstLine">旗舰店日常价</div>
                      <div class="secondLine">
                        {{ item.daily_price?amountFormat(item.daily_price):'-' }}
                      </div>
                    </div>
                    <div class="a4">
                      <div class="firstLine">旗舰店S级价格</div>
                      <div class="secondLine">
                        {{ item.s_class_price?amountFormat(item.s_class_price):'-' }}
                      </div>
                    </div>
                    <div class="a5">
                      <div class="firstLine">直播时活动价</div>
                      <div class="secondLine">
                        {{ amountFormat(item.activity_price) }}
                      </div>
                    </div>
                    <div class="a6">
                      <div class="firstLine">直播间到手价</div>
                      <div class="secondLine">
                        {{ amountFormat(item.finnal_price) }}
                      </div>
                    </div>
                    <div class="a7">
                      <div class="firstLine">成本价</div>
                      <div class="secondLine">
                        {{ amountFormat(item.cost_price) }}
                      </div>
                    </div>
                    <div class="a8">
                      <div class="firstLine">邮费</div>
                      <div class="secondLine">
                        {{ amountFormat(item.freight_amount) }}
                      </div>
                    </div>
                    <div class="a9">
                      <div class="firstLine">税费</div>
                      <div class="secondLine">
                        {{ amountFormat(item.tax_amount) }}
                      </div>
                    </div>
                    <div class="a10">
                      <div class="firstLine">平台佣金比例</div>
                      <div class="secondLine">
                        {{ item.tb_service_rate }}
                      </div>
                    </div>
                  </div>
                  <div class="conal2">
                    <div class="a11">
                      <div class="firstLine">平台佣金</div>
                      <div class="secondLine">
                        {{ amountFormat(item.tb_service_fee) }}
                      </div>
                    </div>
                    <div class="a18">
                      <div class="firstLine">主播佣金比例</div>
                      <div class="secondLine">
                        {{ item.live_commission }}
                      </div>
                    </div>
                    <div class="a19">
                      <div class="firstLine">主播佣金</div>
                      <div class="secondLine">
                        {{ amountFormat(item.live_amount) }}
                      </div>
                    </div>
                    <div class="a12">
                      <div class="firstLine">总成本</div>
                      <div class="secondLine">
                        {{ amountFormat(item.live_total_cost) }}
                      </div>
                    </div>
                    <div class="a13">
                      <div class="firstLine">单品盈亏</div>
                      <div class="secondLine">
                        {{ amountFormat(item.live_profit) }}
                      </div>
                    </div>
                    <div class="a14">销售数据</div>
                    <div class="a15">
                      <div class="firstLine">实际销售金额</div>
                      <div class="secondLine">
                        {{ amountFormat(item.sales_amount) }}
                      </div>
                    </div>
                    <div class="a16">
                      <div class="firstLine">销售数量</div>
                      <div class="secondLine">
                        {{ item.sales_num }}
                      </div>
                    </div>
                    <div class="a17">
                      <div class="firstLine">销售利润</div>
                      <div class="secondLine">
                        {{ amountFormat(item.sales_profit) }}
                      </div>
                    </div>

                    <div class="a20">
                      <div class="firstLine">7天退货金额</div>
                      <div class="secondLine">
                        {{ amountFormat(item.return_amount) }}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </el-form>
        <div class="footer">
          <div></div>
          <div>
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button v-if="!flagDetail" :loading="sureLoading?true:false" type="primary" @click="handleSure">
              {{ formdata.acceptObj.check_status == 10 ? "确认发布":"保 存" }}
            </el-button>
          </div>
        </div>
      </div>
    </el-drawer>
    <!-- excel上传 -->
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" title="上传" width="55%">
      <div style="min-height:300px">
        <el-form ref="import" :model="importData">
          <el-col :span="24">
            <el-form-item label="上传模板">
              <el-link :href="exampleFile" type="primary" target="_blank">点击下载</el-link>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item :rules="[{required: true, message: '请上传文件', trigger: 'change'}]" label="点击上传" prop="file_path">
              <UploadFile v-if="dialogFormVisible1" :files="importData.file_path" :accepted-files="'.xlsx'" :max-files="1" :disabled="true" @changeFile="changeFile1"/>
            </el-form-item>
          </el-col>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">关闭</el-button>
        <el-button v-if="acceptObj.type==='promotelmplementtation'" :loading="btnLoading" type="primary" @click="submitSave()">保存</el-button>
      </div>
    </el-dialog>
    <AddTakeGoodsAccount ref="AddTakeGoodsAccount" :opr-type="0" :accept-obj="formdata.acceptObj" :daihuo-info="daihuoInfo" title-name="添加带货账号" @saveCeleAccount="saveCeleAccount" />
    <TakeGoodsAccountList ref="TakeGoodsAccountList" :accept-obj="formdata.acceptObj" :daihuo-info="daihuoInfo" :check-power="formdata.check_power" @associationCele="saveCeleAccount" />

  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import RedHead from '../components/RedHead'
import UploadFile from '@/components/UploadFile'
import {
  parseTime,
  amountFormat,
  rideClac,
  excClac,
  addClac
} from '@/utils/index' // rideClac乘法 excClac除法
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AddTakeGoodsAccount from '../components/AddTakeGoodsAccount'
import TakeGoodsAccountList from '../components/TakeGoodsAccountList'
import {
  GetBaseData
} from '@/api/common'
export default {
  name: 'LiveAccept',
  components: {
    RedHead,
    UploadFile,
    AddTakeGoodsAccount,
    TakeGoodsAccountList
  },
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    },
    flagDetail: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogFormVisible: false,
      formdata: {
        acceptObj: {},
        cost_and_sale: []
      },
      dialogFormVisible1: false,
      importData: {
        file_path: ''
      },
      exampleFile: process.env.BASE_Download_API + '/Templates/直播推广验收.xlsx',
      btnLoading: false,
      sureLoading: false,
      title: '',
      baseInfo: {},
      daihuoInfo: {}
    }
  },
  watch: {
    dialogFormVisible(newValue, oldValue) {
      if (newValue) {
        this.formdata.acceptObj = JSON.parse(JSON.stringify(this.acceptObj))
        // 直播推广回显
        const work_id = this.formdata.acceptObj.work_id // 记录id
        Api.GetLiveCheckCommentWork({
          work_id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            this.formdata = { ...this.formdata, ...data }
            this.title = `推广验收—${this.formdata.work_no}`
            this.formdata.platform = this.formdata.platform ? this.formdata.platform : '0'
            this.formdata.daihuo_id = this.formdata.daihuo_id ? this.formdata.daihuo_id : null
            this.handleGetCelebPromoteDHInfo(this.formdata)
            this.$nextTick(() => {
              this.$refs.send.clearValidate()
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    rideClac,
    excClac,
    addClac,
    checkPermissionByMeta,
    changeFile(i) {
      this.formdata.img_uris = i
    },
    // 上传
    changeFile1(i) {
      this.importData.file_path = i
    },
    handleOpen() {
      this.dialogFormVisible = true
    },
    // 点击确定按钮
    handleSure() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const formdata = JSON.parse(JSON.stringify(this.formdata))
          if (formdata.acceptObj.check_status !== 10 && formdata.cost_and_sale.length < 1) {
            return this.$message({
              type: 'error',
              message: '请至少导入一条商品数据'
            })
          }
          this.sureLoading = true
          Api.LiveCheckCommentWork({
            ...formdata, celebrity_work_id: formdata.acceptObj.work_id
          }).then(res => {
            this.sureLoading = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功!'
              })
              this.dialogFormVisible = false
              this.$emit('handleEmitList')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // excel导入
    handleExcelImport() {
      this.dialogFormVisible1 = true
    },
    // excel保存
    submitSave() {
      this.$refs['import'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          Api.ImportGoodsFilesInfo({ filePath: this.importData.file_path, work_id: this.formdata.acceptObj.work_id }).then(
            response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '上传成功'
                })
                this.importData.file_path = ''
                const data = response.data.res_content
                this.formdata.cost_and_sale = data.liveCostAndSaleInfos // 数据
                this.formdata.total_sale_amount = data.total_sale_amount // 总销售金额
                this.formdata.total_sale_profit = data.total_sale_profit // 总销售利润
                this.formdata.total_profit_loss = data.total_profit_loss // 实际利润
                this.formdata.total_roi = data.total_roi // ROI
                this.formdata.total_live_amount = data.total_live_amount // 红人总佣金
                this.handleClacRoi()
                this.dialogFormVisible1 = false
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
              this.btnLoading = false
            }
          )
        } else {
          return false
        }
      })
    },
    //! 计算ROI 总销售金额 / 坑位费+所有商品佣金  （主播佣金*销售数量）+坑位费
    handleClacRoi() {
      return
      // 表格总成本的计算
      let tablePrice = 0
      this.formdata.cost_and_sale.forEach(item => {
        const num = this.rideClac(
          Number(item.live_amount),
          Number(item.sales_num)
        )
        tablePrice = this.addClac(tablePrice, num)
      })
      const totalCost = this.addClac(
        Number(this.formdata.acceptObj.cost),
        tablePrice
      )
      // 总销售金额除以总支出
      const total_sale_amount = this.formdata.total_sale_amount
      this.formdata.total_roi = this.excClac(total_sale_amount, totalCost).toFixed(4)
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    async getInfo() {
      await GetBaseData({
        codetypes:
          'CelebrPromotePlatform'
      }).then(response => {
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
     * 带货账号下拉数据随店铺平台而变
     */
    handlePlatformChange(val, item) {
      this.$set(item, 'daihuo_id', null)
      this.handleGetCelebPromoteDHInfo(item)
    },
    /**
     * 获取带货账号下拉数据
     * celeb_id 红人id
     * platform 店铺平台
     */
    handleGetCelebPromoteDHInfo(record) {
      return new Promise(resolve => {
        Api.GetCeleb_Promote_DHInfo({
          celeb_id: this.formdata.acceptObj.celeb_id,
          platform: record.platform
        }).then((res) => {
          if (+res.data.res_status_code === 0) {
            resolve()
            this.$set(record, 'cargoPlatform', res.data.res_content)
            if (record.cargoPlatform && record.cargoPlatform.length === 1) {
              this.$set(record, 'daihuo_id', record.cargoPlatform[0].daihuo_id)
            }
            record.cargoPlatform.find(c => c.id == record.daihuo_id) ? '' : this.$set(record, 'daihuo_id', undefined)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 直接创建
    handleAddAccount(item) {
      this.daihuoInfo = item
      this.$refs.AddTakeGoodsAccount.handleOpen()
    },
    // 点击更多按钮,进行选择
    handleChangeMore(item) {
      this.daihuoInfo = item
      this.$refs.TakeGoodsAccountList.handleOpen()
    },
    async saveCeleAccount(data) {
      if (data) {
        await this.handleGetCelebPromoteDHInfo(this.formdata)
        const account = this.formdata.cargoPlatform.find(item => item.daihuo_account === data.row.daihuo_account)
        if (!data.type && account) {
          // type=0 关联 1取消关联 2新增、修改   确认关联 带货账号为已关联的账号
          this.$set(this.formdata, 'daihuo_id', account.daihuo_id)
        } else if (data.type) {
          !account && this.formdata.daihuo_id === data.row.id && this.$set(this.formdata, 'daihuo_id', null)
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.goodcon {
  margin-top: 10px;
  .goodcontit {
    padding: 8px 0 8px 10px;
    background: #d7d7d7;
    font-size: 12px;
    font-weight: 700;
  }
  .goodconAl {
    .conal1,
    .conal2 {
      font-size: 12px;
      display: flex;
      > div {
        flex: 1;
        border-left: 1px solid #e1e1e1;
        border-top: 1px solid #e1e1e1;
      }
    }
    .conal2 > div {
      border-bottom: 1px solid #e1e1e1;
    }
    .firstLine {
      padding: 8px 10px;
      text-align: center;
      border-bottom: 1px solid #e1e1e1;
    }
    .secondLine {
      padding: 5px;
      text-align: center;
    }
    .a10,
    .a20 {
      border-right: 1px solid #e1e1e1;
    }
    .a1,
    .a14 {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
.goodtitle {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.allaccept {
  padding: 0 20px 20px 20px;
  overflow: auto;
}
.topcon {
  height: 70px;
  padding: 5px 15px;
  background: #f2f2f2;
  display: flex;
}
.tleft,
.tright {
  width: 200px;
}
.tright {
  display: flex;
  justify-content: center;
  align-items: center;
}
.tcon {
  flex: 1;
  display: flex;
  align-items: center;
}
.ellipsis2 {
  margin-left: 26px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.bomcon {
  padding: 10px 0 0 0;
}
.red94 {
  color: #f56c6c;
}
/deep/ .el-drawer__header {
  margin-bottom: 20px;
}
/deep/.el-divider--horizontal {
  margin: 14px 0;
}
.container {
  width: 100%;
  max-height: calc(100vh - 150px);
  position: relative;
  overflow-y: scroll;
  padding: 0 5px;
}
.footer {
  display: flex;
  justify-content: space-between;
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
}
 /deep/.el-form--label-top .el-form-item__label {
    padding: 0 0 2px 0;
    width: 100%;
  }
</style>
