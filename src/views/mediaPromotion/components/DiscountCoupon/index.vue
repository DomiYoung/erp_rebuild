<template>
  <!-- 优惠券 -->
  <el-dialog
    :title="titleName"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    width="1100px">
    <el-form ref="coupon_info" :model="coupon_info" :rules="rules1" label-position="top" class="coupon">
      <el-form-item label="上传优惠券使用截图" prop="attach">
        <UploadFile
          id="logo1"
          :is-allow="flag !== 'look'"
          :files="coupon_info.attach"
          :accepted-files="'.png,.jpg,.gif'"
          :max-files="1"
          :disabled="true"
          @changeFile="changeFile1"/>
      </el-form-item>
      <div style="width:850px;margin-left:50px">
        <el-row :gutter="10">
          <el-col :span="8">
            <el-form-item label="红人" prop="nick_name">
              <el-select
                v-trim v-model="coupon_info.nick_name"
                :disabled="flag == 'look'"
                :remote-method="celebRemote"
                :loading="selectLoading"
                clearable
                remote
                filterable
                placeholder="请输入红人昵称"
                class="filter-item"
                style="width:100%;">
                <el-option
                  v-for="item in celebList"
                  :key="item.celeb_id"
                  :label="item.nick_name"
                  :value="item.nick_name"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="优惠券名称" prop="coupon_name">
              <el-input
                :disabled="flag == 'look'"
                v-trim v-model="coupon_info.coupon_name"
                clearable
                type="text"
                placeholder="请输入优惠券名称"
                style="width:100%;"
                @change="checkCoupon"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺名称" prop="shop_no">
              <el-select v-trim v-model="coupon_info.shop_no" :disabled="flag == 'look'" filterable placeholder="店铺名称" style="width:100%;" @change="checkCoupon">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="8">
            <el-form-item label="有效时间" prop="time">
              <el-date-picker
                v-trim v-model="coupon_info.coupon_validity_time"
                :disabled="flag == 'look'"
                type="date"
                placeholder="开始日期"
                value-format="yyyy-MM-dd"
                style="width: 132px;"
                @change="checkCoupon"/>
              <span style="line-height: 28px;vertical-align: top;">-</span>
              <el-date-picker
                v-trim v-model="coupon_info.coupon_validity_time_end"
                :disabled="flag == 'look'"
                type="date"
                placeholder="结束日期"
                value-format="yyyy-MM-dd"
                style="width: 132px;"
                @change="checkCoupon"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="券类型" prop="coupon_type">
              <el-select v-trim v-model="coupon_info.coupon_type" :disabled="flag == 'look'" placeholder="请选择券类型" style="width:100%;">
                <el-option v-for="item in couponTypeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="返佣商品" prop="goods_name">
              <el-row>
                <el-select v-trim v-model="coupon_info.type" :disabled="flag == 'look'" placeholder="选择类型" style="width:35%;" @change="clearGoodsList">
                  <el-option v-for="item in goodsTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
                <el-select
                  v-trim v-model="coupon_info.goods_name"
                  :disabled="flag == 'look'"
                  :remote-method="goodsRemote"
                  clearable
                  remote
                  filterable
                  placeholder="输入商品名称/商品编码"
                  style="width:63%;"
                  @change="getProduct"
                  @clear="clearList">
                  <el-option
                    v-for="item in goodsList"
                    :key="item.product_id+item.product_type"
                    :label="item.goods_name"
                    :value="item.goods_name"/>
                </el-select>
              </el-row>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="8">
            <el-form-item label="使用条件" prop="use_condition">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.use_condition "
                placeholder="请输入金额"
                class="inputNum">
                <template slot="append">元</template>
              </el-input-number>
            </el-form-item>
            <el-form-item label="发行张数" prop="issue_number">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.issue_number "
                placeholder="请输入发行张数"
                class="inputNum"/>
            </el-form-item>
            <el-form-item label="累计使用张数" prop="use_number">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.use_number "
                placeholder="请输入使用张数"
                class="inputNum"/>
            </el-form-item>
            <el-form-item label="累计支付件数" prop="pay_number">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.pay_number"
                placeholder="请输入支付件数"
                class="inputNum"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="累计支付金额" prop="pay_money">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.pay_money "
                placeholder="请输入支付金额"
                class="inputNum"/>
            </el-form-item>
            <el-form-item label="券面额" prop="coupon_money">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.coupon_money "
                placeholder="请输入券面额"
                class="inputNum">
                <template slot="append">元</template>
              </el-input-number>
            </el-form-item>
            <el-form-item label="累计领取张数" prop="receive_number">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.receive_number "
                placeholder="请输入累计张数"
                class="inputNum"/>
            </el-form-item>
            <el-form-item label="累计使用率" prop="use_rate">
              <el-input-number
                :controls="false"
                :disabled="flag == 'look'"
                :min="0"
                v-trim v-model="coupon_info.use_rate "
                placeholder="请输入使用率"
                class="inputNum">
                <template slot="append">%</template>
              </el-input-number>
            </el-form-item>

          </el-col>
          <el-col :span="8">
            <div v-if="product_list && product_list.length > 0" class="product_list">
              <div v-for="(item,index) in product_list" :key="index" class="product_name">
                <p>【{{ item.goods_suite_no }}】{{ item.goods_name }}</p>
                <i v-if="item&&flag!=='look'" class="el-icon-close iconClas" @click="delProduct(index)"></i>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible=false">取消</el-button>
      <el-button v-if="flag!=='look'" :loading="btnLoading" type="primary" @click="submitApply()">确认</el-button>
    </div>
  </el-dialog>
</template>
<script>
import celebApi from '@/api/mediaPromotion/newPromotionPlan'
import couponApi from '@/api/mediaPromotion/refundConfirm'
import { GetShopList } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import { parseTime, amountFormat, rideClac } from '@/utils/index'
export default {
  name: 'DiscountCoupon',
  components: { UploadFile },
  props: {
    flag: {
      type: String
    },
    titleName: {
      type: String
    },
    productList: {
      type: Array
    },
    nick_name: {
      type: String
    }
  },
  data() {
    var checkGoods = (rule, value, callback) => {
      setTimeout(() => {
        if (this.product_list == undefined || this.product_list < 1) {
          callback(new Error('请输入商品名称'))
        } else {
          callback()
        }
      }, 100)
    }
    var checkTimes = (rule, value, callback) => {
      setTimeout(() => {
        if (!this.coupon_info.coupon_validity_time) {
          callback(new Error('请输入有效日期'))
        } else if (!this.coupon_info.coupon_validity_time_end) {
          callback(new Error('请输入有效日期'))
        } else {
          callback()
        }
      }, 100)
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      dialogVisible: false,
      listLoading: false,
      total: 0,
      list: [],
      btnLoading: false,
      rules1: {
        /* attach: [
          { required: true, message: "请选择优惠券截图", trigger: "change" },
        ], */
        nick_name: [
          { required: true, message: '请输入红人昵称', trigger: 'change' }
        ],
        coupon_name: [
          { required: true, message: '请输入优惠券名称', trigger: 'blur' }
        ],
        shop_no: [{ required: true, message: '请选择店铺', trigger: 'change' }],
        time: [
          { required: true, validator: checkTimes, trigger: 'blur' }
        ],
        coupon_type: [
          { required: true, message: '请选择券类型', trigger: 'change' }
        ],
        goods_name: [
          {
            validator: checkGoods,
            required: true,
            trigger: 'blur'
          }
        ],
        pay_money: [
          { required: true, message: '请输入支付金额', trigger: 'blur' }
        ]
        /* use_condition: [
          { required: true, message: "请输入金额", trigger: "blur" },
        ],
        coupon_money: [
          { required: true, message: "请输入券面额", trigger: "blur" },
        ],
        issue_number: [
          { required: true, message: "请输入发行张数", trigger: "blur" },
        ],
        receive_number: [
          { required: true, message: "请输入累计张数", trigger: "blur" },
        ],
        use_number: [
          { required: true, message: "请输入使用张数", trigger: "blur" },
        ],
        use_rate: [
          { required: true, message: "请输入使用率", trigger: "blur" },
        ],
        pay_number: [
          { required: true, message: "请输入支付件数", trigger: "blur" },
        ], */
      },
      selectLoading: false,
      coupon_info: {},
      coupon_id: undefined,
      celebList: [], // 红人下拉列表
      shopList: [], // 店铺下拉列表
      couponTypeList: [
        { value: 1, name: '商品券' },
        { value: 2, name: '店铺券' }
      ], // 券类型
      goodsList: [], // 商品下拉列表
      product_list: [],
      goodsTypeList: [
        { value: 0, name: '商品编码' },
        { value: 1, name: '商品名称' }
      ]
    }
  },
  watch: {
    productList: {
      handler(newValue, oldValue) {
        if (newValue) {
          // 推广新建时显示红人昵称和商品列表
          if (this.nick_name) {
            this.coupon_info.nick_name = this.nick_name
          }
          this.product_list = this.productList
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    rideClac,
    handleOpen() {
      this.dialogVisible = true
      this.clearCouponInfo()
      this.clearList()
      if (this.flag == 'create') {
        this.$set(this, 'coupon_id', 0)
      }
    },
    getInfo() {
      GetShopList({ shop_type: 'Tmall' }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取优惠券信息
    getCouponData(id) {
      this.$set(this, 'coupon_id', id)
      couponApi.GetCouponData({ coupon_id: id }).then((res) => {
        if (res.data.res_status_code == 0) {
          const coupon = res.data.res_content
          coupon.product_select_list.forEach((item) => {
            this.product_list.push(item)
          })
          delete coupon.product_select_list
          this.coupon_info = Object.assign({}, coupon)
          this.coupon_info.use_rate = this.rideClac(coupon.use_rate, 100)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 图片解析
    getcouponInfo(img_url) {
      couponApi.GetCouponByImg({ img_url: img_url }).then((res) => {
        if (res.data.res_status_code == 0) {
          const coupon_info = res.data.res_content
          coupon_info.attach = this.coupon_info.attach
          delete coupon_info.celeb_id
          delete coupon_info.shop_no
          delete coupon_info.goods_id
          coupon_info.coupon_validity_time = parseTime(coupon_info.coupon_validity_time, '{y}-{m}-{d}')
          coupon_info.coupon_validity_time_end = parseTime(coupon_info.coupon_validity_time_end, '{y}-{m}-{d}')
          this.$set(this, 'coupon_info', coupon_info)
        } else {
          this.$set(this.coupon_info, 'coupon_name', '')
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 搜索红人
    celebRemote(query) {
      if (query !== '') {
        this.selectLoading = true
        celebApi
          .GetCelebrityList({
            celeb_nickname: query,
            page_size: 50,
            page_no: 1,
            is_show_select: false
          })
          .then((res) => {
            if (res.data.res_status_code == 0) {
              this.selectLoading = false
              this.celebList = res.data.res_content.data_list
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
      } else {
        this.celebList = []
      }
    },
    // 搜索商品
    goodsRemote(query) {
      if (query !== '') {
        couponApi.GetProductSelects({ type: this.coupon_info.type, key_word: query }).then((res) => {
          if (res.data.res_status_code == 0) {
            this.goodsList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.clearList()
      }
    },
    // 验证优惠券是否存在
    checkCoupon() {
      if (this.coupon_info.coupon_name && this.coupon_info.shop_no && this.coupon_info.coupon_validity_time && this.coupon_info.coupon_validity_time_end) {
        couponApi.CheckHasExistCoupon({
          coupon_name: this.coupon_info.coupon_name,
          id: this.coupon_id,
          shop_no: this.coupon_info.shop_no,
          coupon_validity_time: this.coupon_info.coupon_validity_time,
          coupon_validity_time_end: this.coupon_info.coupon_validity_time_end
        }).then((res) => {
          if (res.data.res_status_code == 0) {
            if (!res.data.res_content) {
              this.coupon_info.coupon_name = ''
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 切换商品类型时，清空输入的商品信息
    clearGoodsList() {
      this.$set(this.coupon_info, 'goods_name', '')
      this.clearList()
    },
    clearList() {
      this.$set(this, 'goodsList', [])
    },
    // 商品列表
    getProduct() {
      if (this.coupon_info.goods_name) {
        this.goodsList.forEach(item => {
          if (this.coupon_info.goods_name == item.goods_name) {
            this.product_list.push(item)
            this.product_list = this.unique(this.product_list)
          }
        })
      } else {
        this.clearList()
      }
    },
    // 商品去重
    unique(arr1) {
      const res = new Map()
      return arr1.filter((a) => !res.has(a.product_id) && res.set(a.product_id, 1))
    },
    // 删除商品
    delProduct(index) {
      this.product_list.splice(index, 1)
    },
    changeFile1(i) {
      this.$set(this.coupon_info, 'attach', i)
      this.$refs['coupon_info'].validateField('attach')
      if (this.coupon_info.attach) {
        const url = this.BASE_CDN_API + this.coupon_info.attach
        this.getcouponInfo(url)
      }
    },
    submitApply() {
      this.$refs['coupon_info'].validate((valid) => {
        if (valid) {
          this.coupon_info.product_list = []
          this.coupon_info.comb_product_list = []
          const coupon_info = Object.assign({}, this.coupon_info)
          coupon_info.id = this.coupon_id
          // 根据type类型判断  1:普通商品 2:组合商品
          this.product_list.forEach(item => {
            if (item.product_type == 1) {
              this.coupon_info.product_list.push(item.product_id)
            } else {
              this.coupon_info.comb_product_list.push(item.product_id)
            }
          })
          coupon_info.product_list = [...new Set(this.coupon_info.product_list)].join(',')
          coupon_info.comb_product_list = [...new Set(this.coupon_info.comb_product_list)].join(',')
          this.celebList.forEach((item) => {
            if (item.nick_name == coupon_info.nick_name) {
              coupon_info.celeb_id = item.celeb_id
            }
          })
          this.btnLoading = true
          couponApi.CouponEdit(coupon_info).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.dialogVisible = false
              this.$emit('handleCloseCoupon')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.btnLoading = false
          })
        }
      })
    },
    // 清空数据
    clearCouponInfo() {
      this.product_list = []
      const info = this.coupon_info
      for (const key in info) {
        info[key] = undefined
      }
      this.$nextTick(() => {
        this.$refs['coupon_info'].clearValidate()
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.coupon {
  display: flex;
  .el-input-group__append {
    padding: 0 5px;
  }
  .upload-file {
    display: block;
  }
  .product_list {
    border: 1px solid #c0c4cc;
    padding: 5px;
    max-height: 280px;
    overflow-y: auto;
    .iconClas {
      display: block;
      font-size: 20px;
    }
    .product_name {
      display: flex;
      align-items: center;
      background: #f5f5f5;
      margin-bottom: 3px;
      padding: 0 5px;
    }
  }
  .inputNum{
    width:50%;
    .el-input__inner{
      text-align: left;
    }
  }
}
</style>
