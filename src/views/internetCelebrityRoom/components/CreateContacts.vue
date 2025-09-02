<template>
  <div>
    <el-dialog
      :title="type == 'create' ? '新增联系人' : '编辑联系人'"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="30%"
    >
      <el-form
        class="ruleFormPaper"
        :model="formPaper"
        ref="formPaper"
        :rules="rulesPaper"
        label-width="80px"
        label-position="right"
      >
        <el-form-item label="姓名" prop="contacts_name">
          <el-input
            v-trim v-model="formPaper.contacts_name"
            placeholder="请输入姓名"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="对应红人" prop="celebrity_name">
          <el-input
            v-trim v-model="formPaper.celebrity_name"
            placeholder="请输入对应红人"
            clearable
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input
            v-trim v-model="formPaper.phone"
            placeholder="请输入电话"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-input
            v-trim v-model="formPaper.role"
            placeholder="请输入角色"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="职务" prop="post">
          <el-input
            v-trim v-model="formPaper.post"
            placeholder="请输入职务"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="部门" prop="dept">
          <el-input
            v-trim v-model="formPaper.dept"
            placeholder="请输入部门"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select
            v-trim v-model="formPaper.sex"
            class="w100"
            clearable
            filterable
            placeholder="请选择性别"
          >
            <el-option
              v-for="item in baseInfo['sex']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="微信" prop="wx">
          <el-input
            v-trim v-model="formPaper.wx"
            placeholder="请输入微信"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="电子邮箱" prop="email">
          <el-input
            v-trim v-model="formPaper.email"
            placeholder="请输入电子邮箱"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="所在地区">
          <el-row class="dfx">
            <el-select
              v-trim v-model="formPaper.province"
              clearable
              filterable
              placeholder="请选择省"
              @change="changeProvince()"
            >
              <el-option
                v-for="item in provinceList"
                :key="item.region_id"
                :label="item.region_name"
                :value="item.region_id"
              >
              </el-option>
            </el-select>
            <el-select
              style="margin:0 5px"
              v-trim v-model="formPaper.city"
              clearable
              filterable
              placeholder="请选择市"
              @change="changeCity()"
            >
              <el-option
                v-for="item in cityList"
                :key="item.region_id"
                :label="item.region_name"
                :value="item.region_id"
              >
              </el-option>
            </el-select>
            <el-select
              v-trim v-model="formPaper.district"
              clearable
              filterable
              placeholder="请选择区"
            >
              <el-option
                v-for="item in countyList"
                :key="item.region_id"
                :label="item.region_name"
                :value="item.region_id"
              >
              </el-option>
            </el-select>
          </el-row>
        </el-form-item>
        <el-form-item label="地址" prop="address">
          <el-input
            v-trim v-model="formPaper.address"
            placeholder="请输入地址"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-trim v-model="formPaper.remark"
            type="textarea"
            :rows="4"
            placeholder="请输入备注"
            clearable
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitSave()" :loading="loading"
          >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  SaveCelebrityContacts,
  GetCelebrityContactsInfo
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { GetRegionList, GetBaseData } from "@/api/common";
export default {
  name: "CreateContacts",
  components: {},
  props: {
    id: [String, Number],
    isBd: {
      type: Boolean
    },
    obj: {
      type: Object
    },
    type: {
      type: String,
      default: "create"
    },
    celebrityName: {
      type: String // 对应红人
    },
    celebrityId: {
      type: Number // 对应红人id
    }
  },
  computed: {},
  watch: {},
  data() {
    return {
      dialogFormVisible: false,
      baseInfo: {},
      formPaper: {
        contacts_name: "",
        celebrity_id: null,
        celebrity_name: "",
        phone: "",
        sex: "",
        wx: "",
        email: "",
        province: null,
        city: null,
        district: null,
        address: "",
        remark: "",
        post: "",
        dept: "",
        role: ""
      },
      rulesPaper: {
        contacts_name: [
          {
            required: true,
            message: "请输入姓名",
            trigger: ["blur", "change"]
          }
        ],
        phone: [
          {
            required: true,
            message: "请输入电话",
            trigger: ["blur", "change"]
          }
        ]
      },
      provinceList: [],
      cityList: [],
      countyList: [],
      loading: false
    };
  },
  watch: {
    celebrityName: {
      handler(val) {
        if (val) {
          this.$set(this.formPaper, "celebrity_name", val);
        }
      }
    },
    celebrityId: {
      handler(val) {
        if (val) {
          this.$set(this.formPaper, "celebrity_id", val);
        }
      }
    }
  },
  created() {},
  methods: {
    async getInfo() {
      await GetBaseData({
        codetypes: "cele_plateform_code,sex"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // 查询省
      await GetRegionList({ parent_id: "1" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDiaOpen() {
      this.dialogFormVisible = true;
      this.getInfo();
      this.$nextTick(() => {
        if (this.type === "create") {
          this.$refs["formPaper"].resetFields();
          this.$set(this.formPaper, "celebrity_name", this.celebrityName);
          this.$set(this.formPaper, "celebrity_id", this.celebrityId);
          this.formPaper.province = null;
          this.formPaper.city = null;
          this.formPaper.district = null;
        } else {
          if (!this.isBd) {
            this.getDetail();
          } else {
            this.$refs["formPaper"].clearValidate();
            this.formPaper = Object.assign({}, this.obj);
            this.$set(this.formPaper, "celebrity_name", this.celebrityName);
            this.$set(this.formPaper, "celebrity_id", this.celebrityId);
          }
          if (this.formPaper.province) {
            this.getProvinceCity();
          }
          if (this.formPaper.city) {
            this.getCityCountry();
          }
        }
        this.resetFormdata(this.formPaper)
      });
    },
    getDetail() {
      GetCelebrityContactsInfo({ id: this.id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$nextTick(() => {
            this.$refs["formPaper"].resetFields();
            this.formPaper = res.data.res_content;
            this.resetFormdata(this.formPaper);
            this.formPaper.celebrity_name = this.celebrityName;
            this.formPaper.celebrity_id = this.celebrityId;
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    submitSave() {
      this.$refs["formPaper"].validate(valid => {
        if (valid) {
          this.loading = true;
          SaveCelebrityContacts(this.formPaper).then(response => {
            this.loading = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.$emit("handleSuccess", true);
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    /**
     * @description: 获取省列表
     * @param {type}
     * @return {type}
     */
    getProvinceList() {
      // 查询省
      GetRegionList({ parent_id: "1" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 选择省
    changeProvince() {
      this.getProvinceCity();
      this.$set(this.formPaper, "district", "");
      this.$set(this.formPaper, "city", "");
    },
    /**
     * @description: 省改后 获取市等操作
     * @param {*}
     * @return {*}
     */
    getProvinceCity() {
      if (!this.formPaper.province) return;
      GetRegionList({ parent_id: this.formPaper.province }).then(response => {
        if (response.data.res_status_code == 0) {
          this.cityList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 选择市
    changeCity() {
      this.getCityCountry();
      this.$set(this.formPaper, "district", "");
    },
    /**
     * @description: 获取市 区县相关
     * @param {*}
     * @return {*}
     */
    getCityCountry() {
      if (!this.formPaper.city) return;

      GetRegionList({ parent_id: this.formPaper.city }).then(response => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    resetFormdata(object) {
      for (const key in object) {
        const element = object[key];
        if (!element) {
          object[key] = null;
        }
        if (key == "sex" && !element) {
          object[key] = "0";
        }
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.mr10 {
  margin-right: 10px;
}
.dfx {
  display: flex;
  justify-content: space-around;
  flex-direction: row;
}
</style>
