// 直播验收 mks
<template>
    <div>
        <!-- 直播推广验收 -->
        <el-drawer title="直播推广验收" :append-to-body="true" :close-on-click-modal="false" :wrapperClosable="true" :visible.sync="dialogFormVisible" size="1200px" direction="rtl">
            <div class="allaccept">
                <el-form ref="send" :model="formdata" label-position="top">
                    <div>
                        <div class="allcontent">
                            <div class="topcon">
                                <div class="tleft">
                                    <RedHead :name="formdata.acceptObj.celeb_nickname" :type="formdata.acceptObj.celeb_type" :typeName="formdata.acceptObj.celeb_type_name"></RedHead>
                                </div>
                                <div class="tcon">
                                  <div>
                                    <div class="pictureText">
                                        <img class="image" :src="BASE_CDN_API+formdata.acceptObj.plateform_icon" :title="formdata.acceptObj.plateform_name" alt="">
                                        <span>{{ formdata.acceptObj.work_type_name}}—{{formdata.acceptObj.promote_type_name}}</span>
                                    </div>
                                    <div class="moreGood">
                                        <el-popover placement="top-start" title="商品信息" width="200" trigger="hover">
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
                                        <div class="bold red fz-l">¥{{amountFormat(formdata.acceptObj.cost)}}</div>
                                        <div>
                                            <span class="fz-s">{{formdata.acceptObj.publish_time}}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="bomcon">
                                <el-row :gutter="10">
                                    <el-col :span="6">
                                        <el-form-item label="直播时间" prop="live_date" :rules="[
                                                {required: true, message: '请填写直播时间', trigger: 'change'}
                                            ]">
                                            <el-date-picker :disabled="flagDetail" style="width:100%;" v-trim v-model="formdata.live_date" type="datetime" value-format='yyyy-MM-dd HH:mm:ss' placeholder="选择日期及时间">
                                            </el-date-picker>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3">
                                        <el-form-item label="观看人数" prop="audience_number" :rules="[
                                                {required: true, message: '请填写观看人数', trigger: 'blur'}
                                            ]">
                                            <el-input :disabled="flagDetail" v-trim v-model.number.trim="formdata.audience_number" placeholder="填入数字"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3">
                                        <el-form-item label="同时在线人数" prop="online_number" :rules="[
                                                {required: true, message: '请填写在线人数', trigger: 'blur'}
                                            ]">
                                            <el-input :disabled="flagDetail" v-trim v-model.number.trim="formdata.online_number" placeholder="填入数字"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="2">
                                        <el-form-item label="总销售金额">
                                            <span>{{amountFormat(formdata.total_sale_amount)}}</span>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="2">
                                        <el-form-item label="总销售利润">
                                            <span>{{amountFormat(formdata.total_sale_profit)}}</span>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="2">
                                        <el-form-item label="实际利润">
                                            <span>{{amountFormat(formdata.total_profit_loss,4)}}</span>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="2">
                                        <el-form-item label="ROI">
                                            <span>{{formdata.total_roi}}</span>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="2">
                                        <el-form-item label="红人总佣金">
                                            <span>{{amountFormat(formdata.total_live_amount)}}</span>
                                        </el-form-item>
                                    </el-col>
                                </el-row>
                                <el-row :gutter="10">
                                    <el-col :span="6">
                                        <el-form-item label="上传发布截图" prop="img_uris">
                                            <UploadFile :isAllow="!flagDetail" :files="formdata.img_uris" :acceptedFiles="'.jpg,.gif,.png,'" :maxFiles="9999" :disabled='true' @changeFile="changeFile"></UploadFile>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3">
                                        <el-form-item label="平台热门费用" prop="platform_hot_cost">
                                            <el-input :disabled="flagDetail" @change="handleClacRoi" @keyup.native="handleKeyUp($event)" v-trim v-model="formdata.platform_hot_cost" placeholder="选填"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3">
                                        <el-form-item label="费用说明" prop="cost_explain">
                                            <el-input :disabled="flagDetail" v-trim v-model="formdata.cost_explain" placeholder="选填"></el-input>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="10">
                                        <el-form-item label="备注">
                                            <el-input :disabled="flagDetail" type="textarea" :rows="5" v-trim v-model="formdata.memo" placeholder="选填"></el-input>
                                        </el-form-item>
                                    </el-col>

                                </el-row>
                            </div>

                        </div>
                    </div>
                    <!-- 商品数据 -->
                    <el-divider></el-divider>
                    <div class="goodsData">
                        <div class="goodtitle">
                            <span>商品数据</span>
                            <el-button type="primary" v-if="!flagDetail" @click="handleExcelImport">excel导入</el-button>
                        </div>
                        <div class="goodcon" v-for="(item,index) in formdata.cost_and_sale" :key="index">
                            <!-- 单个 -->
                            <div class="goodcontit">
                                {{item.oak_spec_name}}
                            </div>
                            <div class="goodconAl">
                                <div class="conal1">
                                    <div class='a1'>单品信息</div>
                                    <div class='a2'>
                                        <div class="firstLine">C店零售价</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.retail_price)}}
                                        </div>
                                    </div>
                                    <div class='a3'>
                                        <div class="firstLine">旗舰店日常价</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.daily_price)}}
                                        </div>
                                    </div>
                                    <div class="a4">
                                        <div class="firstLine">旗舰店S级价格</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.s_class_price)}}
                                        </div>
                                    </div>
                                    <div class="a5">
                                        <div class="firstLine">直播时活动价</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.activity_price)}}
                                        </div>
                                    </div>
                                    <div class="a6">
                                        <div class="firstLine">直播间到手价</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.finnal_price)}}
                                        </div>
                                    </div>
                                    <div class="a7">
                                        <div class="firstLine">成本价</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.cost_price)}}
                                        </div>
                                    </div>
                                    <div class="a8">
                                        <div class="firstLine">邮费</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.freight_amount)}}
                                        </div>
                                    </div>
                                    <div class="a9">
                                        <div class="firstLine">税费</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.tax_amount)}}
                                        </div>
                                    </div>
                                    <div class="a10">
                                        <div class="firstLine">平台佣金比例</div>
                                        <div class="secondLine">
                                            {{item.tb_service_rate}}
                                        </div>
                                    </div>
                                </div>
                                <div class="conal2">
                                    <div class="a11">
                                        <div class="firstLine">平台佣金</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.tb_service_fee)}}
                                        </div>
                                    </div>
                                    <div class="a18">
                                        <div class="firstLine">主播佣金比例</div>
                                        <div class="secondLine">
                                            {{item.live_commission}}
                                        </div>
                                    </div>
                                    <div class="a19">
                                        <div class="firstLine">主播佣金</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.live_amount)}}
                                        </div>
                                    </div>
                                    <div class="a12">
                                        <div class="firstLine">总成本</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.live_total_cost)}}
                                        </div>
                                    </div>
                                    <div class="a13">
                                        <div class="firstLine">单品盈亏</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.live_profit)}}
                                        </div>
                                    </div>
                                    <div class="a14">销售数据</div>
                                    <div class="a15">
                                        <div class="firstLine">实际销售金额</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.sales_amount)}}
                                        </div>
                                    </div>
                                    <div class="a16">
                                        <div class="firstLine">销售数量</div>
                                        <div class="secondLine">
                                            {{item.sales_num}}
                                        </div>
                                    </div>
                                    <div class="a17">
                                        <div class="firstLine">销售利润</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.sales_profit)}}
                                        </div>
                                    </div>
                                    
                                    <div class="a20">
                                        <div class="firstLine">7天退货金额</div>
                                        <div class="secondLine">
                                            {{amountFormat(item.return_amount)}}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </el-form>
                <div style="margin-top:20px;text-align:right;" v-if="formdata.cost_and_sale.length > 0">
                    <el-button @click="dialogFormVisible = false">取 消</el-button>
                    <el-button type="primary" :loading="sureLoading?true:false" v-if="!flagDetail" @click="handleSure">确 定</el-button>
                </div>
            </div>
        </el-drawer>
        <!-- excel上传 -->
        <el-dialog title="上传" :visible.sync="dialogFormVisible1" :append-to-body="true" width="55%">
            <div style="min-height:300px">
                <el-form ref="import" :model="importData">
                    <el-col :span="24">
                        <el-form-item label="上传模板">
                            <el-link :href="exampleFile" type="primary" target="_blank">点击下载</el-link>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="点击上传">
                            <UploadFile :files="importData.file_path" v-if="dialogFormVisible1" :acceptedFiles="'.xlsx'" :maxFiles="1" :disabled='true' @changeFile="changeFile1"></UploadFile>
                        </el-form-item>
                    </el-col>
                </el-form>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible1 = false">关闭</el-button>
                <el-button type="primary" :loading="btnLoading?true:false" @click="submitSave()">保存</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import Api from "@/api/mediaPromotion/promoteImplementation";
import RedHead from "../components/RedHead";
import UploadFile from "@/components/UploadFile";
import {
  parseTime,
  amountFormat,
  rideClac,
  excClac,
  addClac
} from "@/utils/index"; // rideClac乘法 excClac除法
export default {
  name: "LiveAccept",
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    },
    flagDetail:{
      type: Boolean,
      default: false
    },
  },
  components: {
    RedHead,
    UploadFile
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      dialogFormVisible: false,
      formdata: {
        acceptObj: {},
        cost_and_sale: []
      },
      dialogFormVisible1: false,
      importData: {
        file_path: ""
      },
      exampleFile:
        process.env.BASE_Download_API + "/Templates/直播推广验收.xlsx",
      btnLoading: false,
      sureLoading:false,
    };
  },
  methods: {
    parseTime,
    amountFormat,
    rideClac,
    excClac,
    addClac,
    changeFile(i) {
      this.formdata.img_uris = i;
    },
    // 上传
    changeFile1(i) {
      this.importData.file_path = i;
    },
    handleOpen() {
      this.dialogFormVisible = true;
    },
    // 点击确定按钮
    handleSure() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          this.sureLoading = true;
          let formdata = JSON.parse(JSON.stringify(this.formdata));
          console.log({
            ...formdata,celebrity_work_id:formdata.acceptObj.work_id
          })
          Api.LiveCheckCommentWork({
            ...formdata,celebrity_work_id:formdata.acceptObj.work_id
          }).then(res => {
            this.sureLoading = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功!"
              });
              this.dialogFormVisible = false;
              this.$emit("handleEmitList");
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // excel导入
    handleExcelImport() {
      this.dialogFormVisible1 = true;
    },
    // excel保存
    submitSave() {
      this.btnLoading = true;
      Api.ImportGoodsFilesInfo({ filePath: this.importData.file_path }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "上传成功"
            });
            this.importData.file_path = "";
            let data = response.data.res_content;
            this.formdata.cost_and_sale = data.liveCostAndSaleInfos; // 数据
            this.formdata.total_sale_amount = data.total_sale_amount; // 总销售金额
            this.formdata.total_sale_profit = data.total_sale_profit; // 总销售利润
            this.formdata.total_profit_loss = data.total_profit_loss; // 实际利润
            // this.formdata.total_roi = data.total_roi; // ROI
            this.formdata.total_live_amount = data.total_live_amount; // 红人总佣金
            this.handleClacRoi();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
          this.dialogFormVisible1 = false;
        }
      );
      this.btnLoading = false;
    },
    //!计算ROI 总销售金额 / 坑位费+所有商品佣金  （主播佣金*销售数量）+坑位费
    handleClacRoi() {
      // 表格总成本的计算
      let tablePrice = 0;
      this.formdata.cost_and_sale.forEach(item => {
        let num = this.rideClac(
          Number(item.live_amount),
          Number(item.sales_num)
        );
        tablePrice = this.addClac(tablePrice, num);
      });
      let totalCost = this.addClac(
        Number(this.formdata.acceptObj.cost),
        tablePrice
      );
      // 总销售金额除以总支出
      let total_sale_amount = this.formdata.total_sale_amount;
      this.formdata.total_roi = this.excClac(total_sale_amount, totalCost).toFixed(4);
    },
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    }
  },
  watch: {
    dialogFormVisible(newValue, oldValue) {
      if (newValue) {
        this.formdata.acceptObj = JSON.parse(JSON.stringify(this.acceptObj));
        // 直播推广回显
        let work_id = this.formdata.acceptObj.work_id; // 记录id
        Api.GetLiveCheckCommentWork({
          work_id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            let data = res.data.res_content;
            this.formdata = { ...this.formdata, ...data };
            this.$nextTick(() => {
              this.$refs.send.clearValidate();
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      }
    }
  }
};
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
  padding: 10px 0 0 0;
}
</style>