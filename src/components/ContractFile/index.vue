<template>
  <div style="display:inline-block">
    <div v-if="contractNo">
      <div v-for="(item,i) in contractNo.split(',')" :key="i">
        <el-tooltip  placement="right-end">
          <div slot="content" class="cp" @click="copyText(item)" ><i class="el-icon-document-copy"/> 复制</div>
          <span class="cp underline mg_0 minuscolor" :id="item" @click="handleLookFile(item)">{{item}}</span>
        </el-tooltip>

      </div>
      <el-dialog title="查看文件" :visible.sync="dialogTableVisible" width="800px" :append-to-body="true">
        <p>签署文件：</p>
        <div>
          <UploadFile :files="filesSignLook" :acceptedFiles="'.pdf'" :maxFiles="9999" :disabled="true" :isAllow="false"></UploadFile>
        </div>
        <p v-if="filesEnclosureLook!==''">附件：
          <span v-if="canEdit" class="addcolor">（附件上传保存后不允许删除，请谨慎操作）</span>
        </p>
        <div>
          <UploadFile v-if="canEdit" @changeFile="changeFileFj" @changeFileName="changeFileNameLook" :filenames="filesNewCompactName" :files="filesNewEnclosureLook" :acceptedFiles="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'" :maxFiles="9999" :disabled="true" :isAllow="true">
          </UploadFile>
          <UploadFile :files="filesEnclosureLook" :filenames="filesOldCompactName" :acceptedFiles="'.pdf'" :maxFiles="9999" :disabled="true" :isAllow="false"></UploadFile>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="dialogTableVisible = false">关 闭</el-button>
          <el-button v-if="canEdit" type="primary" @click="saveClickLook">保存</el-button>
        </span>
      </el-dialog>
    </div>

  </div>
</template>

<script>
import UploadFile from "@/components/UploadFile";
import {
  GetContractFilesByNo,
  UploadContractAttachList
} from "@/api/contractSign";
export default {
  name: "ContractFile",
  components: { UploadFile },
  props: {
    contractNo: {
      type: String, //合同号
      default: ""
    },
    canEdit: {
      type: Boolean, //是否能编辑
      default: false
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      filesSignLook: "",
      filesEnclosureLook: "",
      filesOldCompactName: "",
      filesNewCompactName: "",
      filesNewEnclosureLook: ""
    };
  },
  created() {},
  methods: {
    open() {
      this.dialogTableVisible = true;
    },
    // 点击查看
    handleLookFile(row) {
      this.dialogTableVisible = true;
      this.filesNewEnclosureLook = "";
      this.filesNewCompactName = "";
      GetContractFilesByNo({
        contract_no: row
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.filesSignLook = data.mainfiles.join(",");
          if (data.attachs) this.filesEnclosureLook = data.attachs.join(",");
          if (data.attach_names)
            this.filesOldCompactName = data.attach_names.join(",");
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //!附件保存
    saveClickLook() {
      UploadContractAttachList({
        contract_no: this.contractNo,
        attach_urls: this.filesNewEnclosureLook,
        attach_names: this.filesNewCompactName
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogTableVisible = false;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    changeFileFj(i) {
      this.filesNewEnclosureLook = i;
    },
    changeFileNameLook(i) {
      this.filesNewCompactName = i;
    },
    // 复制
    copyText(i) {
      let text = i;
      var input = document.createElement('input');
      input.setAttribute('id', 'copyInput');
      input.setAttribute('value', text);
      document.getElementsByTagName('body')[0].appendChild(input);
      document.getElementById('copyInput').select();
      if (document.execCommand('copy')) {
          this.$message({
            type: "success",
            message: "复制成功"
          });
      }
      document.getElementById('copyInput').remove();
    }
  }
};
</script>

<style scoped>
</style>
