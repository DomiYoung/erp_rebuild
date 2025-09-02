<template>
    <div>
        <!-- 签署方新增编辑模态框公用 -->
        <el-dialog :title="titleName" :close-on-click-modal="false" @close="handleClose" :visible.sync="dialogVisible" width="750px" :append-to-body="true">
            <el-form class="ruleForm" :model="formate" ref="formate" :rules="upType==1?rules:rulesCopy" label-position="right" label-width="180px">

                <el-form-item label="签署主体" prop="signatory_type">
                    <el-select placeholder="请选择签署主体" @change="handleChangeType" v-trim v-model='formate.signatory_type' style="width:85%;">
                        <el-option v-for="item in signList" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item :label="signFlag?'经办人姓名':'签署主体姓名'" prop="name">
                    <el-select v-trim v-model="formate.name" filterable :allow-create="true" style="width:85%" remote reserve-keyword :placeholder="signFlag?'请输入经办人姓名':'请输入签署主体姓名'" :remote-method="querySearchAsync" @change="handleSelectAsync" :loading="loadingAsync">
                        <el-option v-for="item in restaurantsAsync" :key="item.id" :label="item.name" :value="item.id">
                        </el-option>
                    </el-select>
                    <svg-icon style="margin:0 10px;font-size:22px;cursor:pointer;" @click.native="handleClick" icon-class="aval" />
                </el-form-item>
                <el-form-item label="">
                    <el-alert v-if="!signFlag" title="请确定签署主体和合同主体一致，如果出现法律纠纷，需要承担一切法律后果" style="width:85%;" type="error" effect="dark">
                    </el-alert>
                </el-form-item>
                <el-form-item label="身份证号" prop="idno">
                    <el-input placeholder="请输入身份证号" v-trim v-model="formate.idno" style="width:85%;"></el-input>
                </el-form-item>
                <el-form-item label="手机号" prop="mobile">
                    <el-input placeholder="请输入手机号" v-trim v-model="formate.mobile" style="width:85%;"></el-input>
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input placeholder="请输入邮箱" v-trim v-model="formate.email" style="width:85%;"></el-input>
                </el-form-item>

                <!-- 根据签署主体是否显示企业和个人 -->
                <div v-if="signFlag">
                    <el-form-item label="公司名称" prop="org_name">
                        <el-select v-trim v-model="formate.org_name" :allow-create="true" filterable style="width:85%" remote reserve-keyword placeholder="请输入公司名称" :remote-method="querySearchOrgName" @change="handleSelectOrgName" :loading="loadingOrgName">
                            <el-option v-for="item in restaurantsOrgName" :key="item.id" :label="item.name" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="工商注册号/企业信用代码" prop="org_no">
                        <el-input placeholder="请输入工商注册号/企业信用代码" v-trim v-model="formate.org_no" style="width:85%;"></el-input>
                        <el-link type="primary" href="https://www.qichacha.com/" target="_blank">查询工商注册号/企业信用代码链接</el-link>
                    </el-form-item>
                    <el-form-item label="" prop="seal">
                        <el-checkbox @change="handleSealChange" label='法定代表人章' v-trim v-model='formate.seal' :true-label='1' :false-label='0'></el-checkbox>
                    </el-form-item>
                    <div v-if="sealFlag">
                        <el-form-item label="法人姓名" prop="legal_name">
                            <el-input placeholder="请输入法人姓名" v-trim v-model="formate.legal_name" style="width:85%;"></el-input>
                        </el-form-item>
                        <el-form-item label="法人手机号" prop="legal_mobile">
                            <el-input placeholder="请输入法人手机号" v-trim v-model="formate.legal_mobile" style="width:85%;"></el-input>
                        </el-form-item>
                        <el-form-item label="法人身份证号" prop="legal_idno">
                            <el-input placeholder="请输入法人身份证号" v-trim v-model="formate.legal_idno" style="width:85%;"></el-input>
                        </el-form-item>
                    </div>
                </div>
                <el-form-item label="备注" prop="description">
                    <el-input type="textarea" placeholder="请输入备注内容" :rows="3" v-trim v-model="formate.description" style="width:85%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="handleClose">取 消</el-button>
                <el-button type="primary" @click="handleSave" :disabled="flagAddSign">确 定</el-button>
            </span>
        </el-dialog>
        <!-- 查找联系人列表模态框 -->
        <el-dialog title="联系人列表" :close-on-click-modal="false" :visible.sync="dialogVisibleLink" width="1000px;" :append-to-body="true">
            <div class="filter-container">
                <el-input placeholder='手机号' v-trim v-model='listQuery.mobile' clearable filterable style="width: 200px;" class="filter-item" />
                <el-input placeholder='姓名' v-trim v-model='listQuery.name' clearable filterable style="width: 200px;" class="filter-item" />
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            </div>
            <el-table ref="multipleTable" @row-click="handleSelectionChange" v-loading="listLoading" :key="tableKey" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="300" header-cell-class-name="headerstyle">
                <el-table-column label="操作" align="center" width="60">
                    <template slot-scope="scope">
                        <!-- // 添加一个多选框,控制选中与否 -->
                        <el-checkbox v-trim v-model="scope.row.checked"></el-checkbox>
                    </template>
                </el-table-column>
                <el-table-column label='手机号' width="140" prop='mobile' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.mobile | capitalPhone}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='姓名' width="120" prop='name' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='身份证号' width="140" prop='idno' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.idno | capitalIdNo}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='邮箱' :min-width="140" prop='email' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.email | capitalEmail}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='备注' width="200" prop='remark' align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.remark}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleLink = false">取 消</el-button>
                <el-button type="primary" @click="handleSaveLink">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
import {
  AddSignatory, // 签署人新增确定按钮
  SearchSignator, // 联系人列表查询
  SearchOrg, // 机构模糊远程搜索
  SearchSignatoryByName, // 个人远程模糊搜索
  GetSignatoryDetail, // 精确搜索
  GetOrgDetail // 精确搜索
} from "@/api/contractSign";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
export default {
  name: "aeSignCommon",
  components: { Pagination, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    open: {
      type: Boolean
    }, // 打开模态框
    ae: {
      type: Number
    }, // 区分新增编辑
    signEditRow: {
      type: Object
    }, // 编辑回传数据
    upType: {
      type: Number,
      default: 1
    },
    offline: {
      type: Number
    }
  },
  data() {
    var validatePhone = (rule, value, callback) => {
      let reg = /^(?:(?:\+|00)86)?1\d{10}$/g;
      if (value === "") {
        callback(new Error("请输入手机号"));
      } else if (!reg.test(value)) {
        callback(new Error("请输入正确的手机号"));
      } else {
        callback();
      }
    };
    var validateId = (rule, value, callback) => {
      let reg = /(^\d{8}(0\d|10|11|12)([0-2]\d|30|31)\d{3}$)|(^\d{6}(18|19|20)\d{2}(0\d|10|11|12)([0-2]\d|30|31)\d{3}(\d|X|x)$)/g;
      if (value === "") {
        callback(new Error("请输入身份证号"));
      } else if (!reg.test(value)) {
        callback(new Error("请输入正确的身份证号"));
      } else {
        callback();
      }
    };
    var validateEmail = (rule, value, callback) => {
      let reg = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/g;
      if (value === "") {
        callback(new Error("请输入邮箱号"));
      }
      if (!reg.test(value)) {
        callback(new Error("请输入正确的邮箱号"));
      } else {
        callback();
      }
    };
    return {
      titleName: "新增签署方", // 新增或者编辑
      dialogVisible: false,
      formate: {
        id: null, // id
        name: "", // 签署方姓名
        idno: "", // 签署方身份证
        mobile: "", // 手机号
        email: "", // 邮箱
        description: "", // 备注描述
        signatory_type: 1, // 签署主体类
        org_name: "", //企业名称
        org_no: "", // 工商注册号码
        legal_idno: "", // 法人身份证号
        legal_name: "", // 法人姓名
        legal_mobile: "", // 法人手机号
        verify_url: "", // 实名认证url
        seal: 0, // 法人章
        roleName: "" // !根据角色进行区分
      },
      rules: {
        name: [
          { required: true, message: "请输入经办人姓名", trigger: "blur" }
        ],
        email: [{ required: true, validator: validateEmail, trigger: "blur" }],
        idno: [{ required: true, validator: validateId, trigger: "blur" }],
        mobile: [{ required: true, validator: validatePhone, trigger: "blur" }],
        signatory_type: [
          { required: true, message: "请选择签署主体", trigger: "change" }
        ],
        org_name: [
          { required: true, message: "请输入公司名称", trigger: "blur" }
        ],
        org_no: [
          {
            required: true,
            message: "请输入工商注册号/企业信用代码",
            trigger: "blur"
          }
        ],
        legal_idno: [
          { required: true, message: "请输入法人身份证号", trigger: "blur" }
        ],
        legal_name: [
          { required: true, message: "请输入法人姓名", trigger: "blur" }
        ],
        legal_mobile: [
          { required: true, message: "请输入法人手机号", trigger: "blur" }
        ]
      },
      // 当为纸质合同时非必填项
      rulesCopy: {
        name: [
          { required: true, message: "请输入经办人姓名", trigger: "blur" }
        ],
        mobile: [{ required: true, message: "请输入手机号", trigger: "blur" }],
        signatory_type: [
          { required: true, message: "请选择签署主体", trigger: "change" }
        ],
        org_name: [
          { required: true, message: "请输入公司名称", trigger: "blur" }
        ],
        legal_idno: [
          { required: true, message: "请输入法人身份证号", trigger: "blur" }
        ],
        legal_name: [
          { required: true, message: "请输入法人姓名", trigger: "blur" }
        ],
        legal_mobile: [
          { required: true, message: "请输入法人手机号", trigger: "blur" }
        ]
      },
      loadingAsync: false, //!签署姓名远程搜索
      loadingOrgName: false, // 签署机构远程搜索
      restaurantsAsync: [], //!签署姓名远程搜索
      restaurantsOrgName: [], //!签署机构远程搜索
      signFlag: false, // 企业和个人
      sealFlag: false, // 企业章是否勾选
      signList: [
        {
          label: "个人",
          value: 1
        },
        {
          label: "企业",
          value: 2
        }
      ],
      dialogVisibleLink: false,
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      currentSelectItem: {}, // 保存当前选择的这一项
      flagAddSign: false // 防止重复点击
    };
  },
  filters: {
    capitalPhone(value) {
      if (!value) return "";
      let s = value.substr(0, 3);
      let t = value.substr(value.length - 4);
      return s + "****" + t;
    },
    capitalEmail(value) {
      if (!value) return "";
      let s = value.substr(0, 1);
      let t = value.substr(value.indexOf("@") - 1);
      return s + "*********" + t;
    },
    capitalIdNo(value) {
      if (!value) return "";
      let s = value.substr(0, 4);
      let t = value.substr(value.length - 4);
      return s + "**********" + t;
    }
  },
  methods: {
    // 关闭模态框
    handleClose() {
      this.$emit("closeEmit", false);
    },
    //!签署信息姓名远程搜索
    querySearchAsync(query) {
      if (query !== "") {
        this.loadingAsync = true;
        SearchSignatoryByName({
          name: query
        }).then(res => {
          this.loadingAsync = false;
          if (res.data.res_status_code == 0) {
            let data = res.data.res_content || [];
            this.restaurantsAsync = data.filter(item => {
              return item.name.toLowerCase().indexOf(query.toLowerCase()) > -1;
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.restaurantsAsync = [];
      }
    },
    //!签署信息姓名远程搜索
    handleSelectAsync(val) {
      this.formate.idno = "";
      this.formate.mobile = "";
      this.formate.email = "";
      this.formate.description = "";
      GetSignatoryDetail({
        id: val
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let item = res.data.res_content;
          if (!item.name) {
            this.formate.name = val;
          } else {
            this.formate.name = item.name;
          }
          this.formate.idno = item.idno; // 签署方身份证
          this.formate.mobile = item.mobile; // 手机号
          this.formate.email = item.email;
          this.formate.description = item.remark; // 备注描述
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    //Todo 签署机构远程搜索
    querySearchOrgName(query) {
      if (query !== "") {
        this.loadingOrgName = true;
        SearchOrg({
          orgname: query
        }).then(res => {
          this.loadingOrgName = false;
          if (res.data.res_status_code == 0) {
            let data = res.data.res_content || [];
            this.restaurantsOrgName = data.filter(item => {
              return item.name.toLowerCase().indexOf(query.toLowerCase()) > -1;
            });
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.restaurantsOrgName = [];
      }
    },
    //Todo 签署机构远程搜索
    handleSelectOrgName(val) {
      this.formate.org_no = "";
      this.formate.legal_idno = "";
      this.formate.legal_mobile = "";
      this.formate.legal_name = "";
      GetOrgDetail({
        id: val
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let item = res.data.res_content;
          this.formate.org_no = item.code;
          this.formate.legal_idno = item.legal_idno;
          this.formate.legal_mobile = item.legal_mobile;
          this.formate.legal_name = item.legal_name;
          if (!item.name) {
            this.formate.org_name = val;
          } else {
            this.formate.org_name = item.name;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 选择签署主体企业或者个人,1个人，2企业
    handleChangeType(val) {
      this.formate.org_name = "";
      this.formate.org_no = "";
      this.formate.legal_idno = "";
      this.formate.legal_name = "";
      this.formate.legal_mobile = "";
      this.formate.seal = 0;
      if (val == 1) {
        this.signFlag = false;
      } else {
        this.signFlag = true;
      }
    },
    // 判断企业章的勾选或者未勾选
    handleSealChange(val) {
      if (val == 1) {
        this.sealFlag = true;
      } else {
        this.sealFlag = false;
      }
    },
    // 点击总的确定按钮
    handleSave() {
      // 校验必填项
      this.$refs["formate"].validate(valid => {
        if (valid) {
          if (!this.signFlag) {
            this.$confirm(
              "请确定签署主体和合同主体一致，如果出现法律纠纷，需要承担一切法律后果",
              "提示",
              {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning"
              }
            )
              .then(() => {
                this.saveEigner();
              })
              .catch(() => {
                this.$message({
                  type: "info",
                  message: "已取消删除"
                });
              });
          } else {
            this.saveEigner();
          }
        } else {
          return false;
        }
      });
    },
    // 保存方法
    saveEigner() {
      this.flagAddSign = true;
      let formateObj = Object.assign({}, this.formate);
      formateObj.offline = this.offline; // 区分纸质还是电子的
      AddSignatory(formateObj).then(res => {
        this.flagAddSign = false;
        if (res.data.res_status_code == 0) {
          // 成功代表校验成功，将值返回并关闭模态框
          this.formate.id = res.data.res_content.id;
          this.formate.verify_url = res.data.res_content.verify_url; // 实名认证url
          let obj = Object.assign({}, this.formate);
          obj.auto_sign = false; //!是自动添加还是自动落章
          this.$emit("signComfirmValue", obj);
          this.handleClose();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 点击弹出
    handleClick() {
      this.dialogVisibleLink = true;
      this.$nextTick(() => {
        this.currentSelectItem = {};
        this.getList();
      });
    },
    // 点击联系人列表确定按钮
    handleSaveLink() {
      if (!this.currentSelectItem.id) {
        return this.$message({
          type: "error",
          message: "请选择一项联系人信息"
        });
      }
      this.dialogVisibleLink = false;
      let item = this.currentSelectItem;
      this.formate.id = item.id; // 特别的id
      this.formate.name = item.name; // 姓名
      this.formate.email = item.email; // 邮箱
      this.formate.mobile = item.mobile; // 电话
      this.formate.idno = item.idno; // 身份证号
      this.formate.description = item.remark; // 备注
    },
    // 搜索
    handleFilter() {
      this.getList();
    },
    // 查询列表
    getList() {
      this.listLoading = true;
      SearchSignator(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.list.forEach(item => {
            this.$set(item, "checked", false);
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 单选
    handleSelectionChange(row) {
      this.list.forEach(item => {
        // 排他,每次选择时把其他选项都清除
        if (item.id == row.id) {
          this.$set(item, "checked", true);
        } else {
          this.$set(item, "checked", false);
        }
      }); // 如果使用单选框,这里可以把当前选中的这一项先保存起来
      this.currentSelectItem = row;
    }
  },
  watch: {
    open(newValue, oldValue) {
      // 如果是新增
      if (this.ae == 1) {
        this.titleName = "新增签署方";
        this.signFlag = false;
        this.sealFlag = false;
        this.$nextTick(() => {
          this.$refs["formate"].resetFields();
          this.formate.signatory_type = 1;
          this.formate.seal = 0;
          this.formate.org_name = "";
          this.formate.org_no = "";
          this.formate.legal_name = "";
          this.formate.legal_idno = "";
          this.formate.legal_mobile = "";
          this.formate.verify_url = "";
          this.formate.roleName = ""; //!根据这个将数据添加和编辑到列表中
        });
      } else {
        // 如果是编辑
        this.titleName = "编辑";
        let obj = this.signEditRow;
        this.formate.id = obj.id;
        this.formate.name = obj.name;
        this.formate.idno = obj.idno;
        this.formate.mobile = obj.mobile;
        this.formate.email = obj.email;
        this.formate.description = obj.remark;
        this.formate.signatory_type = obj.sign_type;
        this.formate.roleName = obj.roleName; //!判断是对哪条数据进行编辑
        this.formate.verify_url = obj.verify_url;
        if (obj.sign_type == 1) {
          this.signFlag = false;
          this.formate.seal = 0;
          this.formate.org_name = "";
          this.formate.org_no = "";
        } else {
          this.signFlag = true;
          this.formate.seal = obj.seal;
          this.formate.org_name = obj.orgname;
          this.formate.org_no = obj.orgno;
          if (obj.seal == 0) {
            this.sealFlag = false;
            this.formate.legal_idno = "";
            this.formate.legal_name = "";
            this.formate.legal_mobile = "";
          } else {
            this.sealFlag = true;
            this.formate.legal_name = obj.legal_name;
            this.formate.legal_mobile = obj.legal_mobile;
            this.formate.legal_idno = obj.legal_idno;
          }
        }
      }
      this.dialogVisible = newValue;
    }
  }
};
</script>