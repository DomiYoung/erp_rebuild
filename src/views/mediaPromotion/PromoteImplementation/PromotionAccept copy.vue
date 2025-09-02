<template>
  <!-- 一般推广验收 -->
  <el-drawer :append-to-body="true" :close-on-click-modal="false" :wrapper-closable="true" :visible.sync="dialogFormVisible" title="推广验收" size="1100px" direction="rtl">
    <div class="allaccept">
      <el-form ref="sendaccept" :model="formdata" label-position="top">
        <div>
          <div class="allcontent">
            <div class="topcon">
              <div class="tleft">
                <RedHead :name="formdata.acceptObj.celeb_nickname" :type="formdata.acceptObj.celeb_type" :type-name="formdata.acceptObj.celeb_type_name"/>
              </div>
              <div class="tcon">
                <div>
                  <div class="pictureText">
                    <img :src="BASE_CDN_API+formdata.acceptObj.plateform_icon" :title="formdata.acceptObj.plateform_name" class="image" alt=""/>
                    <span>{{ formdata.acceptObj.work_type_name }}—{{ formdata.acceptObj.promote_type_name }}</span>
                  </div>
                  <div class="moreGood">
                    <el-popover placement="top-start" title="商品信息" width="320" trigger="hover">
                      <div class="fz-s">
                        <span v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1}，${a.goods_name}` }}<br/></span>
                      </div>
                      <div slot="reference" class="ellipsis2 fz-s">
                        <span v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1}，${a.goods_name}` }}<br/></span>
                      </div>
                    </el-popover>
                  </div>
                </div>
              </div>
              <div class="tright">
                <div>
                  <div class="bold">
                    <span v-if="formdata.acceptObj.commission_rate" class="fz-m">佣金<span class="yellow3c">{{ rideClac(Number(formdata.acceptObj.commission_rate),100) }}%</span></span>
                    <span class="red fz-l">¥{{ amountFormat(formdata.acceptObj.cost) }}</span>
                  </div>
                  <div style="text-align:right">
                    <span class="fz-s">{{ formdata.acceptObj.publish_time }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="bomcon">
              <el-row :gutter="10">
                <el-col :span="7">
                  <el-form-item :rules="{required: true, message: '链接地址不能为空', trigger: 'blur'}" prop="publish_link" label="发布链接">
                    <el-input v-trim :disabled="flagDetail" v-model="formdata.publish_link" placeholder="填入链接地址">
                      <template v-if="flagDetail" slot="append">
                        <span style="cursor:pointer;color:blue" @click="handleClickLinkTo(formdata.publish_link)">点击跳转</span>
                      </template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="7">
                  <el-form-item :rules="{required: true, message: '实际投放日期不能为空', trigger: 'change'}" label="实际投放日期" prop="launch_date_actual">
                    <el-date-picker v-trim :disabled="flagDetail" v-model="formdata.launch_date_actual" style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择日期"/>
                  </el-form-item>
                </el-col>
                <el-col :span="10">
                  <el-row :gutter="10">
                    <el-col :span="6">
                      <el-form-item label="曝光/阅读量" prop="read_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.read_count" placeholder="选填"/>
                      </el-form-item>
                    </el-col>
                    <el-col
                      v-if="formdata.acceptObj.plateform_code != 'xhs' &&
                      formdata.acceptObj.plateform_code != 'wx'"
                      :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '转发不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="转发"
                        prop="forward_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.forward_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.acceptObj.plateform_code != 'wx'" :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '评论不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="评论"
                        prop="comment_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.comment_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '点赞不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="点赞"
                        prop="agree_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.agree_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.acceptObj.plateform_code == 'wx'" :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '在看数不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="在看"
                        prop="see_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.see_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.acceptObj.plateform_code == 'xhs'" :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '收藏数不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="收藏"
                        prop="store_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.store_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                    <el-col v-if="formdata.acceptObj.plateform_code == 'bz'" :span="6">
                      <el-form-item
                        :rules="[
                          {required: true, message: '弹幕数不能为空', trigger: 'blur'},
                          { type: 'number', message: '必须为数字值'}
                        ]"
                        label="弹幕数"
                        prop="barrage_count">
                        <el-input v-trim :disabled="flagDetail" v-model.number.trim="formdata.barrage_count" placeholder="填入数字"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
              </el-row>
              <!-- 上传发布截图 -->
              <el-row :gutter="10">
                <el-col :span="7">
                  <el-form-item :rules="{required: true, message: '截图不能为空', trigger: 'change'}" label="上传发布截图" prop="attach">
                    <UploadFile :is-allow="!flagDetail" :files="formdata.attach" :accepted-files="'.jpg,.gif,.png,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
                  </el-form-item>
                </el-col>
                <el-col :span="7">
                  <el-row :gutter="10">
                    <el-col :span="12">
                      <el-form-item label="平台商单费用" prop="platform_simple_cost">
                        <el-input v-trim :disabled="flagDetail" v-model="formdata.platform_simple_cost" placeholder="选填" @keyup.native="handleKeyUp($event)"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="平台热门费用" prop="platform_hot_cost">
                        <el-input v-trim :disabled="flagDetail" v-model="formdata.platform_hot_cost" placeholder="选填" @keyup.native="handleKeyUp($event)"/>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-col>
                <el-col :span="10">
                  <el-form-item label="费用说明">
                    <el-input v-trim :disabled="flagDetail" :rows="5" v-model="formdata.cost_explain" type="textarea" placeholder="选填"/>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
        </div>
        <!-- 优惠券返佣 -->
        <div class="couponRebate">
          <!-- 左侧展示 -->
          <div class="rebateLeft">
            <div class="rebateTitle">
              <span class="bold">优惠券返佣</span>
              <span v-if="checkPermission(['developer'])&&!flagDetail" style="cursor:pointer;" class="addRebate fz-s bold blue" @click="handleAddRebate">新建优惠券</span>
            </div>
            <div class="rebateCon">
              <div v-for="(coupon,ci) in formdata.coupon_list" :key="ci" class="single">
                <span class="mr5">{{ ci+1 }}.</span>
                <el-select
                  v-trim
                  :disabled="flagDetail || coupon.commission_status == 30"
                  v-model="coupon.id"
                  :remote-method="(query)=>{remoteMethod(query,coupon)}"
                  :loading-coupon="loadingCoupon"
                  class="mr5"
                  style="width:250px"
                  filterable
                  remote
                  reserve-keyword
                  placeholder="请输入优惠券名称">
                  <el-option
                    v-for="item in coupon.list"
                    :key="item.id"
                    :label="item.coupon_name"
                    :value="item.id"/>
                </el-select>
                <span v-if="!flagDetail && coupon.commission_status != 30" class="el-icon-delete delete" @click="handleDeleteSingle(ci)"></span>
              </div>
              <div class="plus">
                <span v-if="!flagDetail" class="el-icon-circle-plus-outline plusAdd" @click="handlePlusAdd"></span>
              </div>
            </div>
          </div>
          <!-- 右侧展示 -->
          <div v-if="formdata.coupon_summary.coupon_detail_list.length > 0" class="rebateRight">
            <div v-for="(item,index) in formdata.coupon_summary.coupon_detail_list" :key="index" class="single">
              <div class="s1">{{ item.coupon_name }}</div>
              <div v-if="item.coupon_status == 30" class="s2">
                <span>有效销售金额</span>
                <span>{{ amountFormat(item.sale_money) }}</span>
              </div>
              <div v-if="item.coupon_status == 30" class="s3">
                <span>返佣金额</span>
                <span>{{ amountFormat(item.back_commission_money) }}</span>
              </div>
              <div v-if="item.coupon_status == 20" class="s4">优惠券返佣待确认</div>
            </div>
            <div class="total">
              <div class="s1"></div>
              <div class="s2">
                <span>总有效销售金额</span>
                <span>{{ amountFormat(formdata.coupon_summary.total_sale_money) }}</span>
              </div>
              <div class="s3">
                <span>总返佣金额</span>
                <span>{{ amountFormat(formdata.coupon_summary.total_back_commission_money) }}</span>
              </div>
            </div>
          </div>
        </div>
        <!-- 验收评价  -->
        <div class="acceptance">
          <el-row :gutter="20" class="ptb10">
            <el-col :span="5" class="bold">合作评价</el-col>
            <el-col :span="4">&nbsp;</el-col>
            <el-col :span="5" class="fz-s">打分</el-col>
            <el-col :span="10" class="fz-s">评论</el-col>
          </el-row>
          <el-row :gutter="20" class="ptb10" style="border-bottom:1px solid #e6e6e6;">
            <el-col :span="5" class="fz-m">媒介专员评价</el-col>
            <el-col :span="4">&nbsp;</el-col>
            <el-col :span="5">
              <el-rate v-trim :disabled="flagDetail" v-model="formdata.media_person_score"/>
            </el-col>
            <el-col :span="10">
              <el-input v-trim :disabled="flagDetail" v-model="formdata.media_person_comment" type="textarea"/>
            </el-col>
          </el-row>
          <el-row :gutter="20" class="ptb10" style="border-bottom:1px solid #e6e6e6;">
            <el-col :span="5" class="fz-m">店长/品牌经理评价</el-col>
            <el-col :span="4">&nbsp;</el-col>
            <el-col :span="5">
              <el-rate v-trim v-model="formdata.manager_score"/>
            </el-col>
            <el-col :span="10">
              <el-input v-trim v-model="formdata.manager_comment" type="textarea"/>
            </el-col>
          </el-row>
          <!-- 发起验收时不应显示验收确认部分 -->
          <div v-if="acceptObj.check_status != 10">
            <el-row :gutter="20" class="ptb10">
              <el-col :span="5" class="bold">验收确认</el-col>
              <el-col :span="4">操作</el-col>
              <el-col :span="5" class="fz-s">打分</el-col>
              <el-col :span="10" class="fz-s">评论</el-col>
            </el-row>
            <el-row :gutter="20" class="ptb10" style="border-bottom:1px solid #e6e6e6;">
              <el-col :span="5" class="fz-m">业务主管</el-col>
              <el-col :span="4">
                <el-button v-if="formdata.director_confirm === 0" :disabled="!check_power.has_leader_power" type="primary" @click="handleDirector">验收确认</el-button>
                <span v-else class="fz-s">已确认</span>
              </el-col>
              <el-col :span="5">
                <el-rate v-trim :disabled="!check_power.has_leader_power" v-model="formdata.director_person_score"/>
              </el-col>
              <el-col :span="10">
                <el-input v-trim :disabled="!check_power.has_leader_power" v-model="formdata.director_person_comment" type="textarea"/>
              </el-col>
            </el-row>
            <el-row :gutter="20" class="ptb10" style="border-bottom:1px solid #e6e6e6;">
              <el-col :span="5" class="fz-m">财务主管</el-col>
              <el-col :span="4">
                <el-button v-if="formdata.data_confirm === 0" :disabled="!check_power.has_finance_power" type="primary" @click="handleDataConfirm">验收确认</el-button>
                <span v-else class="fz-s">已确认</span>
              </el-col>
              <el-col :span="5">
                <el-rate v-trim :disabled="!check_power.has_finance_power" v-model="formdata.data_person_score"/>
              </el-col>
              <el-col :span="10">
                <el-input v-trim :disabled="!check_power.has_finance_power" v-model="formdata.data_person_comment" type="textarea"/>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-form>
      <!-- 新增/编辑 优惠券 -->
      <DiscountCoupon ref="DiscountCoupon" :nick_name="acceptObj.celeb_nickname" :product-list="productList" :flag="titleType" :title-name="titleName"/>
      <div style="margin-top:20px;text-align:right;">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button :loading="sureLoading?true:false" type="primary" @click="handleSure">保 存</el-button>
      </div>
    </div>
  </el-drawer>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import RedHead from '../components/RedHead'
import UploadFile from '@/components/UploadFile'
import DiscountCoupon from '../components/DiscountCoupon'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import checkPermission from '@/utils/permission' // 开发权限判断函数
export default {
  name: 'PromotionAccept',
  components: {
    RedHead,
    UploadFile,
    DiscountCoupon
  },
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    }, // check_status = 20 验收中才能进行业务主管和财务主管进行操作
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
        acceptObj: {}, // 列表带出
        coupon_list: [], // 优惠券list
        coupon_summary: {
          coupon_detail_list: []
        }
      },
      check_power: {}, //! 控制业务主管权限和财务主管权限
      titleType: 'create',
      titleName: '新建优惠券',
      sureLoading: false, // loading
      loadingCoupon: false, // 优惠券loading
      productList: [] // 新增优惠券商品得处理
    }
  },
  watch: {
    async dialogFormVisible(newValue, oldValue) {
      if (newValue) {
        this.formdata.acceptObj = JSON.parse(JSON.stringify(this.acceptObj))
        const work_id = this.formdata.acceptObj.work_id // 记录id
        // 一般推广验收编辑接口
        Api.GetWorkComment({
          work_id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            //! 需要判读check_power 业务主管权限和财务主管权限分别控制相应的值
            this.check_power = data.check_power
            // 处理优惠券
            if (data.coupon_list <= 0) {
              data.coupon_list = [
                {
                  id: '',
                  coupon_name: '',
                  list: []
                }
              ]
            }
            if (data.launch_date_actual == '0001-01-01 00:00:00') {
              data.launch_date_actual = ''
            }
            data.read_count = data.read_count ? data.read_count : '' // 曝光/阅读量
            data.forward_count = data.forward_count ? data.forward_count : '' // 转发
            data.comment_count = data.comment_count ? data.comment_count : '' // 评论
            data.agree_count = data.agree_count ? data.agree_count : '' // 点赞
            data.see_count = data.see_count ? data.see_count : '' // 在看
            data.store_count = data.store_count ? data.store_count : '' // 收藏
            data.barrage_count = data.barrage_count ? data.barrage_count : '' // 弹幕数
            data.platform_simple_cost = data.platform_simple_cost ? data.platform_simple_cost : '' // 平台商用费用
            data.platform_hot_cost = data.platform_hot_cost ? data.platform_hot_cost : '' // 平台热门费用
            this.formdata = { ...this.formdata, ...data }
            this.$nextTick(() => {
              this.$refs['sendaccept'].clearValidate()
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
  methods: {
    amountFormat,
    rideClac,
    checkPermission,
    handleOpen() {
      this.dialogFormVisible = true
    },
    //! 优惠券远程搜索
    remoteMethod(query, item) {
      if (query !== '') {
        this.loadingCoupon = true
        const work_id = this.formdata.acceptObj.work_id
        Api.GetCouponList({
          work_id,
          coupon_name: query
        }).then(res => {
          this.loadingCoupon = false
          if (res.data.res_status_code == 0) {
            this.$set(item, 'list', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.$set(item, 'list', [])
      }
    },
    //! 业务以及财务主管确认
    handleTwoRoleCheck(type) {
      Api.TwoRoleCheck({
        type,
        work_id: this.formdata.acceptObj.work_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          if (type === 1) {
            this.formdata.director_confirm = 1
          } else {
            this.formdata.data_confirm = 1
          }
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 业务主管确认
    handleDirector() {
      this.handleTwoRoleCheck(1)
    },
    //! 财务主管确认需要判断是否全部优惠券已确认
    handleDataConfirm() {
      const flag = this.formdata.coupon_summary.coupon_detail_list.some(item => {
        return item.coupon_status == 10
      })
      if (flag) {
        return this.$message({
          type: 'error',
          message: '需要先确认返佣金额，才能完成验收确认'
        })
      }
      this.handleTwoRoleCheck(2)
    },
    // 点击确定验收的接口
    handleSave(formdata) {
      this.sureLoading = true
      Api.CheckCommentWork({
        ...formdata
      }).then(res => {
        this.sureLoading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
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
    },
    // 点击确定验收完成
    handleSure() {
      this.$refs['sendaccept'].validate(valid => {
        if (valid) {
          // 如果是团购形式，优惠券必填项work_type_name =='团购'
          const formdata = JSON.parse(JSON.stringify(this.formdata))
          const work_type_name = formdata.acceptObj.work_type_name
          const celeb_id = formdata.acceptObj.celeb_id
          //! 媒介专员和合作评价与打分为必填
          if (!formdata.media_person_score || !formdata.media_person_comment) {
            return this.$message({
              type: 'error',
              message: '媒介专员打分与评论需必填！'
            })
          }
          if (work_type_name == '团购') {
            const flag = formdata.coupon_list.every(item => item.id)
            if (!flag) {
              return this.$message({
                type: 'error',
                message: '团购形式优惠券需必填'
              })
            }
          }
          //! 找出优惠券的所有红人id，是否与带出的红人id相同
          const celeb_idList = []
          formdata.coupon_list.forEach(a => {
            a.list.forEach(item => {
              if (item.id === a.id) {
                celeb_idList.push(item.celeb_id)
              }
            })
          })
          const couFlag = celeb_idList.every(item => item == celeb_id)
          if (!couFlag) {
            this.$confirm(
              '优惠券红人昵称信息与推广不同，确认使用这张优惠券计算返佣或ROI？',
              '提示',
              {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }
            )
              .then(() => {
                this.handleSave(formdata)
              })
              .catch(() => {
                this.$message({
                  type: 'info',
                  message: '已取消'
                })
              })
          } else {
            this.handleSave(formdata)
          }
        } else {
          return false
        }
      })
    },
    // 上传截图
    changeFile(i) {
      this.$set(this.formdata, 'attach', i)
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 新增优惠券
    handleAddRebate() {
      this.titleType == 'create'
      this.titleName = '新建优惠券'
      const list = this.acceptObj.product ? this.acceptObj.product : []
      this.productList = list.map(item => {
        return {
          goods_name: item.goods_name,
          product_id: item.product_id,
          product_type: 1
        }
      })
      this.$refs.DiscountCoupon.handleOpen()
    },

    // 点击优惠券加号
    handlePlusAdd() {
      this.formdata.coupon_list.push({
        id: '',
        coupon_name: '',
        list: []
      })
    },
    // 点击优惠券减号
    handleDeleteSingle(index) {
      this.$confirm(
        '确认删除优惠券后，将不使用这张优惠券计算本次推广的返佣或ROI？',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          this.formdata.coupon_list.splice(index, 1)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 点击跳转
    handleClickLinkTo(url) {
      window.open(url)
    }
  }
}
</script>

<style lang="scss" scoped>
.allaccept {
  padding: 0 20px 30px 20px;
  overflow: auto;
}

.topcon {
  min-height: 70px;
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
  margin-top: 12px;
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
  padding: 10px 0;
}
.el-scrollbar__wrap {
  overflow-x: hidden;
}
.blue {
  color: #67a0eb;
}
.mr5 {
  margin-right: 5px;
}
// 优惠券
.couponRebate {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #e6e6e6;
  border-bottom: 1px solid #e6e6e6;
  border-right: 1px solid #e6e6e6;
  .rebateLeft {
    padding: 10px 0;
    .single {
      margin-top: 10px;
      .delete {
        font-size: 16px;
        color: red;
        cursor: pointer;
      }
    }
    .plus {
      margin-top: 8px;
      .plusAdd {
        font-size: 20px;
        font-weight: 700;
        cursor: pointer;
        margin-left: 20px;
      }
    }
  }
  .rebateRight {
    border-left: 1px solid #e6e6e6;
    // 单条
    .single {
      display: flex;
      align-items: center;
      border-bottom: 1px solid #e6e6e6;
      padding: 10px 10px;
      font-size: 12px;
    }
    .s1 {
      width: 150px;
    }
    .s2 {
      width: 120px;
      display: flex;
      flex-direction: column;
      text-align: right;
      :nth-child(2) {
        margin-top: 5px;
        font-weight: 700;
      }
    }
    .s3 {
      width: 120px;
      display: flex;
      flex-direction: column;
      text-align: right;
      :nth-child(2) {
        margin-top: 5px;
        font-weight: 700;
        color: #deb25f;
      }
    }
    .s4{
      width:240px;
      text-align: right;
    }
    //总计
    .total {
      display: flex;
      align-items: center;
      padding: 10px 10px;
      font-size: 12px;
    }
  }
}
// 验收评价
.acceptance {
  .ptb10{
    padding:10px 0;
  }
}
.yellow3c {
  color: #e8a23c;
}
</style>
