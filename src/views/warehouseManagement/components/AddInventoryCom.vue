<template>
  <div>
    <!-- 新建弹窗 -->
    <el-dialog
      v-if="dialogVisible"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :title="title"
      width="25%"
    >
      <el-form
        ref="ruleForm"
        :model="ruleForm"
        :rules="rules"
        label-width="135px"
      >
        <el-form-item label="状态编码" prop="status_no">
          <el-input
            v-model="ruleForm.status_no"
            :disabled="title === '编辑'"
            class="w100"
            clearable
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="状态名称" prop="status_name">
          <el-input
            v-model="ruleForm.status_name"
            :disabled="title === '编辑'"
            class="w100"
            clearable
            placeholder="请输入"
          />
        </el-form-item>
        <el-form-item label="是否计入可用库存" prop="is_stock">
          <el-select
            v-model="ruleForm.is_stock"
            class="filter-item w100"
            clearable
            filterable
            placeholder="请选择"
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否可用" prop="is_enable">
          <el-select
            v-model="ruleForm.is_enable"
            class="filter-item w100"
            clearable
            filterable
            placeholder="请选择"
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            :rows="4"
            v-trim
            v-model="ruleForm.remark"
            type="textarea"
            class="filter-item w100"
            placeholder="请输入内容"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="handleSave">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { GetBaseData } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import FormApis from '@/api/commonPage/commonForm.js'
export default {
  name: "AddInventoryCom",
  components: {},
  directives: {
    waves,
  },
  data() {
    return {
      dialogVisible: false,
      title: "",
      listLoading: false,
      ruleForm: {
        status_no: "",
        status_name: "",
        is_stock: "",
        is_enable: "",
        remark: "",
      },
      saveLoading: false,
      baseInfo: {},
      rules: {
        status_no: [
          {
            required: true,
            message: "请输入状态编码",
            trigger: "blur",
          },
        ],
        status_name: [
          { required: true, message: "请输入状态名称", trigger: "blur" },
        ],
        is_stock: [
          {
            required: true,
            message: "请选择是否计入可用库存",
            trigger: "change",
          },
        ],
        is_enable: [
          { required: true, message: "请选择是否可用", trigger: "change" },
        ],
      },
    };
  },
  created() {
    this.getinfo();
  },
  methods: {
    getinfo() {
      GetBaseData({
        codetypes: "common_bool",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfo = response.data.res_content;
        }else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
    },

    // 弹框
    openHandle(row) {
      this.dialogVisible = true;
      // 判断是新增还是编辑
      if (row) {
        this.title = "编辑";
        this.ruleForm = {...row};
      } else {
        this.title = "新增";
        this.ruleForm = {
          status_no: "",
          status_name: "",
          is_stock: "",
          is_enable: "",
          remark: "",
        };
      }
    },

    // 保存
    handleSave() {
      this.$refs["ruleForm"].validate((valid) => {
        if (!valid) return;
        this.saveLoading = true;
        const params = {
          docModel: 'WarehouseStockConfig',
          formData: JSON.stringify({ ...this.ruleForm })
        }
        const paramsObj = {
          module: 'erp',
          params: { ...params }
        }
        FormApis['SaveDocument'](paramsObj).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.$emit("refresh");
            this.dialogVisible = false;
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 5000
            })
          }
        }).finally(() => {
          this.saveLoading = false
        })
        
      });
    },
  },
};
</script>
