<template>
  <div>
    <div class="cropper-content">
      <div class="cropper" style="text-align:right">
        <vueCropper :img="optionImg" :outputSize="option.outputSize" :outputType="option.outputType" :info="true"
          :full="option.full" :canMove="option.canMove" :canMoveBox="option.canMoveBox" :fixedBox="option.fixedBox"
          :original="option.original" :autoCrop="option.autoCrop" :autoCropWidth="option.autoCropWidth"
          :autoCropHeight="option.autoCropHeight" :centerBox="option.centerBox" :high="option.high"
          :infoTrue="option.infoTrue" :enlarge="option.enlarge" class="cropper" ref="cropper"></vueCropper>
      </div>
      <div class="cropper-form">
        <h3 class="cropper-txt">完善收款信息</h3>
        <h4 class="cropper-txt1">支付流水号</h4>
        <el-input placeholder="请填写流水号" v-trim v-model="receipts_order" type="number" clearable filterable style="width: 300px;"
          class="filter-item"></el-input>
        <el-image style="width: 300px; height: 100px" v-if="previewImg" :src="previewImg"></el-image>
        <el-button style="width: 80px;margin:10px 0 120px 0px" type="primary" @click="finish">确认识别</el-button>
        <div style="float:right">
          <el-button @click="cancel()">取 消</el-button>
          <el-button type="primary" @click="subImage">保存</el-button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { GetTextFromImg, UploadBase64Img } from "@/api/finance";
import { VueCropper } from "vue-cropper";

export default {
  name: "VueCroper",
  components: {
    VueCropper
  },
  props: {
    optionImg: {
      type: String, //打款图片
      default: ""
    }
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      option: {
        outputSize: 1, //裁剪生成图片的质量
        full: true, //输出原图比例截图 props名full
        autoCrop: true, //    是否默认生成截图框
        outputType: "jpeg || png || webp", //裁剪生成图片的格式
        canMove: false, //上传图片是否可以移动
        canMoveBox: true, //截图框能否拖动
        fixedBox: false, //固定截图框大小 不允许改变
        original: false, //上传图片按照原始比例渲染
        autoCropWidth: "240", //默认生成截图框宽度
        autoCropHeight: "40", //默认生成截图框高度
        centerBox: true, //截图框是否被限制在图片里面
        high: false, //是否按照设备的dpr 输出等比例图片
        infoTrue: false, //true 为展示真实输出图片宽高 false 展示看到的截图框宽高
        enlarge: 1, //图片根据截图框输出比例倍数
        maxImgSize: 500 //限制图片最大宽度和高度
      },
      previewImg: "", //裁剪图片url
      receipts_order: "", //预览流水号
      dialogVisibleImg: false,
    };
  },
  methods: {
    finish() {
      this.$refs.cropper.getCropData(data => {
        this.previewImg = data;
        GetTextFromImg({ base64_img: this.previewImg }).then(res => {
          if (res.data.res_status_code == 0) {
            this.receipts_order = res.data.res_content.text;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      });
    },
    subImage() {
      UploadBase64Img({ base64_img: this.previewImg }).then(res => {
        if (res.data.res_status_code == 0) {
          this.previewImg =
            this.BASE_CDN_API + res.data.res_content;
          this.$emit("orderNo", this.receipts_order);
          this.$emit("orderImg", this.previewImg);
          // 清空数据
          this.$set(this, "previewImg", "");
          this.$set(this, "receipts_order", "");
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    cancel() {
      this.$emit("handleCancel");
      this.$set(this, "previewImg", ""); // 清空数据
      this.$set(this, "receipts_order", "");
    }
  }
};
</script>
<style scoped>
.cropper-content {
  display: flex;
}
.cropper {
  width: 600px;
  height: 600px;
  margin: 0 100px 20px 0;
}
.cropper-form {
  display: flex;
  flex-direction: column;
}
.cropper-txt {
  margin-bottom: 200px;
}
</style>