<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    title="选择转交用户(转交后)"
    top="5vh"
    width="20%"
  >
    <el-form ref="form" :model="formdata" label-width="80px" :rules="rules">
      <el-form-item label="转交用户" prop="id">
        <SelectUserCom ref="SelectUserCom" :onlyActive="true" @userSelect="userSelectHandle" />
      </el-form-item>
      <el-form-item label="转交部门" prop="department_id">
        <el-select
          v-model="formdata.department_id"
          filterable
          clearable
          placeholder="请选择转交部门"
          style="width: 100%"
          class="filter-item"
        >
          <el-option
            v-for="item in departmentList"
            :key="+item.id"
            :label="item.name"
            :value="+item.id"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <span>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button
          type="primary"
          @click="handleAdd"
          >确定</el-button
        >
      </span>
    </div>
  </el-dialog>
</template>

<script>
import SelectUserCom from "@/views/kolPurchase/DocumentTransfer/components/SelectUserCom";
import { Handover } from "@/api/kolPurchase/KolPickOrder";
import Api from "@/api/platformRecharge/index";

export default {
  components: {
    SelectUserCom,
  },
  data() {
    return {
      dialogVisible: false,
      formdata: {
        id: null,
        department_id: null,
      },
      userObj: {},
      multipleSelection: [],
      before_handover_user_id: null,
      details: [],
      departmentList: [],
      rules: {
        id: [{ required: true, message: "请选择转交用户", trigger: "blur" }],
        department_id: [{ required: true, message: "请选择转交部门", trigger: "blur" }],
      },
    };
  },

  methods: {
    // 用户选择方法
    userSelectHandle(item) {
      this.formdata.id = item.id;
      // 申请部门
      Api.GetCurrentUserDeptList({userId:item.id}).then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(this.formdata,'department_id',this.departmentList[0].id)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleAdd() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.handover()
        }
      });
    },

    // 保存方法
    handover() {
      const params = {
        before_handover_user_id: this.before_handover_user_id,
        after_handover_user_id: this.formdata.id,
        details: this.details,
        department_id: this.formdata.department_id,
      };
      Handover(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.dialogVisible = false
          this.$message({
            type: "success",
            message: "转交成功",
          });
          this.$emit('transfer')
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 打开弹框
    openHandle(list, id, type) {
      this.dialogVisible = true;
      this.before_handover_user_id = id;
      this.formdata.department_id = null;
      this.formdata.id = null;
      this.departmentList = [];
      // 清理用户组件的数据
      this.$refs.SelectUserCom && this.$refs.SelectUserCom.initialize()
      this.details = []; // 清理之前的 details

      if (type === '1') {
        list.forEach(item => {
          if (item.table) {
            this.details.push({ table: item.table, data: [] });
          }
        });
      }

      if (type === '2') {
        const dataList = list.map(item => ({
          id: item.id,
          order_no: item.order_no
        }));

        const row = JSON.parse(this.$route.query.row);
        this.details.push({ table: row.table, data: dataList });
      }
    }
  },
};
</script>