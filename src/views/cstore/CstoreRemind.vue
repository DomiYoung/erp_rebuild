<template>
  <div style="position:relative">
    <el-row style="padding:20px">
      <el-col :span="24">
        <el-card shadow="hover">
          <div slot="header" class="flex_between_center">
            <div>
              <span>C店提新</span>
              <span v-if="shop_name">--- {{shop_name}}</span>
            </div>
          </div>
          <el-form
            v-loading="loading"
            ref="ruleForm"
            :model="formdata"
            :rules="rules"
            label-width="130px"
            class="demo-ruleForm"
            :disabled="CheckLoginAuth==='0' || status==='8'"
          >
            <el-row>
              <el-col :span="6">
                <el-form-item label="商品品牌" prop="product_brand">
                  <el-select
                    v-trim v-model="formdata.product_brand"
                    filterable
                    allow-create
                    default-first-option
                    placeholder="请选择商品品牌"
                  >
                    <el-option
                      v-for="item in product_brand_list"
                      :key="item.brand_code"
                      :label="item.brand_name"
                      :value="item.brand_name"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="规格信息" prop="gui_message">
                  <el-input v-trim v-model="formdata.gui_message" placeholder="规格信息" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="商品名称" prop="product_name">
                  <el-input v-trim v-model="formdata.product_name" placeholder="商品名称" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="商品条码" prop="product_barcode">
                  <el-input v-trim v-model="formdata.product_barcode" placeholder="商品条码" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="店铺名称" prop="shop_no">
                  <el-select
                    v-trim v-model="formdata.shop_no"
                    clearable
                    filterable
                    placeholder="店铺名称"
                    style="width: 200px;"
                    class="filter-item"
                    @change="shopChange"
                  >
                    <el-option
                      v-for="item in shop"
                      :key="item.shop_no"
                      :label="item.shop_name"
                      :value="item.shop_no"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="其他备注" prop="memo">
                  <el-input
                    type="textarea"
                    :rows="6"
                    :span="8"
                    placeholder="请输入内容"
                    v-trim v-model="formdata.memo"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="上传图片">
                  <UploadFile
                    :files="formdata.file_path"
                    :acceptedFiles="'.jpg,.gif,.png,.pdf'"
                    :maxFiles="100"
                    :disabled="true"
                    :isAllow="CheckLoginAuth!=='0' && status!=='8'"
                    @changeFile="changeFile"
                  ></UploadFile>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-row>
                <el-col :span="24">
                  <el-divider></el-divider>
                  <el-header class="header">采购审核部分</el-header>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="货品简称" prop="product_short_name">
                    <el-input
                      v-trim v-model="formdata.product_short_name"
                      placeholder="货品简称"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="分类" prop="product_detail_class">
                    <el-select
                      v-trim v-model="formdata.product_detail_class"
                      clearable
                      filterable
                      placeholder="分类"
                      class="filter-item"
                      style="width: 100%"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    >
                      <el-option
                        v-for="item in product_detail_list"
                        :key="item.id"
                        :label="item.detail_class"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="商家编码" prop="merchant_no">
                    <el-input
                      v-trim v-model="formdata.merchant_no"
                      placeholder="商家编码"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="货品编码" prop="product_code">
                    <el-input
                      v-trim v-model="formdata.product_code"
                      placeholder="货品编码"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item label="产地" prop="product_origin">
                    <el-select
                      v-trim v-model="formdata.product_origin"
                      clearable
                      filterable
                      placeholder="产地"
                      class="filter-item"
                      style="width: 100%"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    >
                      <el-option
                        v-for="(item, index) in product_origin_list"
                        :key="index"
                        :label="item.region_name"
                        :value="item.region_name"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="预计到货时间" prop="arrival_date">
                    <el-date-picker
                      v-trim v-model="formdata.arrival_date"
                      type="date"
                      placeholder="选择日期"
                      class="date"
                      :picker-options="pickerOptions"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    ></el-date-picker>
                    <!-- <el-checkbox
                      v-trim v-model="checked"
                      class="putaway_check"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    >待上架</el-checkbox> -->
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="预估零售价">
                    <el-input
                      v-trim v-model="formdata.product_price"
                      placeholder="预估零售价"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="规格单位">
                    <el-select
                      v-trim v-model="formdata.gui_unit"
                      clearable
                      filterable
                      placeholder="规格单位"
                      class="filter-item"
                      style="width: 100%"
                      :disabled="checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)!=='9'"
                    >
                      <el-option
                        v-for="item in unitOptions"
                        :key="item.gui_unit"
                        :label="item.label"
                        :value="item.gui_unit"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-col :span="24" class="pd20_0 flex_center_center">
                <div class="detail_bottom">
                  <el-col :span="24" class="pd20_0 flex_center_center">
                    <back :t="parent_t" link="cstoreGoodList" />
                    <el-button
                      type="primary"
                      style="margin: 0 0 0 30px;"
                      @click="submitForm('ruleForm')"
                    >{{submit_btn}}</el-button>
                    <el-button
                        type="danger"
                        style="margin: 0 0 0 30px;"
                        v-if="isReject"
                        @click="dialogFormVisible = true"
                    >驳回</el-button>
                  </el-col>
                </div>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog
      title="提示"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      width="30%"
      @click="dialogVisible = false"
    >
      <span>是否同步到旺店通？</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleCancleSync">取 消</el-button>
        <el-button type="primary" @click="handleSync">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog title="请填写驳回备注" :append-to-body="true" :visible.sync="dialogFormVisible">
      <el-form ref="ruleForm" :model="rejectdata" :rules="rules" class="demo-ruleForm">
        <el-form-item label="备注" prop="reject_memo">
          <el-input
            type="textarea"
            :rows="6"
            :span="8"
            placeholder="请输入内容"
            v-trim v-model="rejectdata.reject_memo"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleRejected('ruleForm')">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import UploadFile from "@/components/UploadFile";
import {
  GetShopByUser,
  GetBrandList,
  GetCountryOrRegionList
} from "@/api/common";
import Back from "@/components/Back";
import {
  GetProductDetailClass,
  PushNewProducts,
  GetNewProduct,
  CreateWDTGoods,
  RejectNewProducts,
  CheckGoodsNo,
  CheckProductBarcode
} from "@/api/cstore";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  data() {
    return {
      id: "",
      dialogFormVisible: false,
      isReject: false,
      loading: false,
      file_path: "",
      checked: true,
      multiple: false,
      CheckLoginAuth: "1",
      status,
      dialogVisible: false,
      shop: [],
      shop_name: "",
      product_id: "",
      brand_name: "",
      submit_btn: "保存",
      parent_t: this.$route.query.parent_t,
      formdata: {
        id: "",
        product_brand: "",
        gui_message: "",
        product_name: "",
        product_barcode: "",
        memo: "",
        pic_address_array: [],
        product_short_name: "",
        product_detail_class: "",
        merchant_no: "",
        product_code: "",
        product_origin: "",
        arrival_date: "",
        product_price: "",
        shop_no: "",
        wait_for_put: "",
        gui_unit: ""
      },
      rejectdata: {
        ids: "",
        reject_memo: ""
      },
      product_detail_list: [], // 分类
      product_brand_list: [], // 品牌
      product_origin_list: [], // 产地
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        }
      },
      unitOptions: [
        {
          gui_unit: "瓶",
          label: "瓶"
        },
        {
          gui_unit: "盒",
          label: "盒"
        },
        {
          gui_unit: "箱",
          label: "箱"
        },
        {
          gui_unit: "无",
          label: "无"
        }
      ]
    };
  },
  components: {
    UploadFile,
    Back
  },
  methods: {
    checkPermissionByMeta,
    changeFile(i) {
      this.file_path = i;
    },
    shopChange(val) {
      if (val === null) return;
      let obj = {};
      obj = this.shop.find(item => {
        return item.shop_no === val;
      });
      this.shop_name = obj.shop_name;
    },
    getInfo() {
      // 分类options
      GetProductDetailClass().then(response => {
        if (response.data.res_status_code == 0) {
          this.product_detail_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 店铺options
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shop = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 品牌options
      GetBrandList(this.brand_name).then(response => {
        if (response.data.res_status_code == 0) {
          this.product_brand_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 产地options
      GetCountryOrRegionList().then(response => {
        if (response.data.res_status_code == 0) {
          this.product_origin_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleSync() {
      CreateWDTGoods({ ids: `${this.product_id},` }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "同步成功"
          });
          this.dialogVisible = false;
          this.$refs[formName].resetFields();
          this.formdata.pic_address_array = [];
          this.formdata.shop_no = this.formdata.product_barcode = this.formdata.product_detail_class = this.formdata.gui_unit = this.formdata.file_path =
            "";
          this.$router.push({
            name: "cstoreGoodList",
            query: {
              activeName: sessionStorage.CstorGoodsActiveName,
              t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
            }
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleCancleSync() {
      this.dialogVisible = false;
      this.$router.push({
        name: "cstoreGoodList",
        query: {
          activeName: sessionStorage.CstorGoodsActiveName,
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      });
    },
    getDetail() {
      let data = { id: this.$route.query.id };
      this.loading = true;
      GetNewProduct(data).then(response => {
        if (response.data.res_status_code == 0) {
          this.loading = false;
          let res = response.data.res_content;
          this.formdata = res;
          this.status = res.status;
          this.CheckLoginAuth = res.identity_role;
          // this.checked = res.wait_for_put ? true : false;
          this.shop_name = res.shop_name;
          this.formdata.product_detail_class =
            Number(res.product_detail_class) || res.product_detail_class;
          this.formdata.id = this.$route.query.id;
          this.formdata.file_path = res.pic_address_array.join(",");
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
        // this.formdata.pic_address_array.length === 0
      });
    },
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          if (this.file_path !== "") {
            this.formdata.pic_address_array = this.file_path.split(",");
          }
          if (this.formdata.pic_address_array.length === 0) {
            this.$message({
              type: "error",
              message: "请上传图片"
            });
            return false;
          }
          // this.wait_for_put = this.checked ? 1 : 0;
          PushNewProducts(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.product_id = response.data.res_content.id;
              if (response.data.res_content.status === "1") {
                this.dialogVisible = true;
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
                this.$refs[formName].resetFields();
                this.formdata.pic_address_array = [];
                this.formdata.shop_no = this.formdata.product_barcode = this.formdata.product_detail_class = this.formdata.gui_unit = this.formdata.file_path =
                  "";
                this.$router.push({
                  name: "cstoreGoodList",
                  query: {
                    activeName: sessionStorage.CstorGoodsActiveName,
                    t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  }
                });
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              }
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    handleRejected(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.rejectdata.ids = `${this.formdata.id},`
          RejectNewProducts(this.rejectdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.$router.push({
                name: "cstoreGoodList",
                query: {
                  activeName: sessionStorage.CstorGoodsActiveName,
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              });
              this.$message({
                type: "success",
                message: "驳回成功"
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    async handleCheckGoodsNo() {
      let form = {};
      form.product_code = this.formdata.product_code;
      await CheckGoodsNo(form).then(response => {
        return new Promise((resolve, reject) => {
          if(response.data.res_status_code == 0) {
            resolve();
          }else {
            reject(response.data.res_message)
          }
        })
      })
    },
    async handleCheckProductBarcode() {
      let form = {};
      form.product_barcode = this.formdata.product_barcode;
      await CheckProductBarcode(form).then(response => {
        return new Promise((resolve, reject) => {
          if(response.data.res_status_code == 0) {
            resolve();
          }else {
            reject(response.data.res_message)
          }
        })
      })
    }
  },
  created() {
    if (this.$route.query.id) {
      if(this.checkPermissionByMeta('cstor_check',this.$route.meta.page_functions)==='9') {
        this.submit_btn = '审核';
        this.isReject = true;
      }
      this.getDetail();
    }
    this.getInfo();
  },
  computed: {
    rules: function() {
      let self = this;
      const rules = {
        product_brand: [
          {
            required: true,
            message: "请选择商品品牌",
            trigger: "change"
          }
        ],
        gui_message: [
          {
            required: true,
            message: "请输入规格信息",
            trigger: "blur"
          }
        ],
        product_name: [
          {
            required: true,
            message: "请输入商品名称",
            trigger: "blur"
          }
        ],
        product_barcode: [
          {
            validator: function(rule, value, callback) {
              if (value) {
                self.handleCheckProductBarcode().then(() => {
                  callback();
                }).catch(err => {
                  callback(err)
                })
              }else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        shop_no: [
          {
            required: true,
            message: "请选择店铺名称",
            trigger: "change"
          }
        ],
        memo: [
          {
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }
        ],
        product_detail_class: [
          {
            validator: function(rule, value, callback) {
              if (
                !value &&
                (self.CheckLoginAuth !== "0" &&
                  checkPermissionByMeta(
                    "cstor_check",
                    self.$route.meta.page_functions
                  ) === "9")
              ) {
                callback(new Error("请选择分类"));
              } else {
                callback();
              }
            },
            trigger: "change"
          }
        ],
        merchant_no: [
          {
            validator: function(rule, value, callback) {
              if (
                !value &&
                (self.CheckLoginAuth !== "0" &&
                  checkPermissionByMeta(
                    "cstor_check",
                    self.$route.meta.page_functions
                  ) === "9")
              ) {
                callback(new Error("请输入商家编码"));
              } else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        product_code: [
          {
            validator: function(rule, value, callback) {
              if (
                !value &&
                (self.CheckLoginAuth !== "0" &&
                  checkPermissionByMeta(
                    "cstor_check",
                    self.$route.meta.page_functions
                  ) === "9")
              ) {
                callback(new Error("请输入货品编码"));
              } else if(self.CheckLoginAuth !== "0" &&
                  checkPermissionByMeta(
                    "cstor_check",
                    self.$route.meta.page_functions
                  ) === "9") {
                self.handleCheckGoodsNo().then(() => {
                  callback();
                }).catch(err => {
                  callback(err)
                })
              }else {
                callback();
              }
            },
            trigger: "blur"
          }
        ],
        reject_memo: [
          {
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
  }
};
</script>

<style lang="scss" scoped>
.header {
  padding: 0;
}
.date {
  width: 100%;
}
.putaway_check {
  width: 25%;
}
</style>

