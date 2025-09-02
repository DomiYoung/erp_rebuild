<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @change="getNum" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
        </el-option>
      </el-select>
      <el-input placeholder='微信号' v-trim v-model='listQuery.wechat_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='客户网名' v-trim v-model='listQuery.buyer_nick' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <span v-if="listQuery.shop_no" class="fz-s">店铺被打标数:{{num}}</span>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <div class="content">
      <el-row>
        <el-col class="con_content">
          <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="150" header-cell-class-name="headerstyle">
            <el-table-column label='微信号' width="150" prop='wechat_id' align="center">
              <template slot-scope="scope">
                <span style="text-decoration: underline;cursor: pointer;" @click="handleDisplay(scope.row)">{{ scope.row.wechat_id}}</span>
              </template>
            </el-table-column>
            <el-table-column label='旺旺号' width="150" prop='buyer_nick' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.buyer_nick}}</span>
              </template>
            </el-table-column>
            <el-table-column label='绑定微信号' width="150" prop='head_id' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.head_id}}</span>
              </template>
            </el-table-column>
            <el-table-column label='性别' width="150" prop='gender' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.gender}}</span>
              </template>
            </el-table-column>
            <el-table-column label='生日' width="150" prop='birth' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.birth}}</span>
              </template>
            </el-table-column>
            <el-table-column label='地区' width="250" prop='area' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.area}}</span>
              </template>
            </el-table-column>
            <el-table-column label='下单次数' width="100" prop='total_times' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.total_times}}</span>
              </template>
            </el-table-column>
            <el-table-column label='总下单金额' width="150" prop='total_sales' align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.total_sales}}</span>
              </template>
            </el-table-column>
            <el-table-column label='最后下单时间' prop='last_order' align="center" :formatter="parseTime">
            </el-table-column>
          </el-table>

        </el-col>
      </el-row>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleTableEdit(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-row class="mt-10 specific">
        <el-col :span="6" class="con-label">
          <el-row type="flex" justify="space-around" class="label">
            <el-col>标签:</el-col>
            <el-col style="text-align:right;">
              <el-button @click="handleAddLabel" type="primary">新增标签</el-button>
            </el-col>
          </el-row>
          <div v-if="labelFlag" class="labelDiv">
            <div class="mt-10 plr-10">
              <el-popover :key="item.label_id" v-for="item in labels" placement="top" width="200" trigger="hover">
                <div>
                  <span>{{item.create_time | capitalize}}</span><br/>
                  <span>{{item.create_user_name}}</span>
                </div>
                <el-tag slot="reference" closable type="success" @close="handleClose(item.buyer_nick,item.label_id)">
                  {{item.label_name}}
                </el-tag>
              </el-popover>
            </div>
          </div>
        </el-col>
        <el-col :span="18" class="plr-10">
          <el-tabs v-trim v-model="activeName" @tab-click="handleTabClick">
            <el-tab-pane label="备注" name="first">
              <div v-if="remarkLabel">
                <div>
                  <el-button class="ml-10" @click="handleAddRemark" type="primary">新增备注</el-button>
                </div>
                <el-table class="mt-10" v-loading="listLoading" :key="tableKey" ref="tableRemark" :data="listRemark" border fit stripe style="width: 100%;" :height="500" header-cell-class-name="headerstyle">
                  <el-table-column label='日期' width="300" prop='create_time' align="center" :formatter="parseTime">
                  </el-table-column>
                  <el-table-column label='内容' prop='remark' align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.remark}}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </el-tab-pane>
            <el-tab-pane label="店铺订单" name="second">
              <OakCrmGoods :querySb="querySb" :typeAct="1" />
            </el-tab-pane>
            <el-tab-pane label="所有订单" name="third">
              <OakCrmGoods :querySb="querySb" :typeAct="2" />
            </el-tab-pane>
          </el-tabs>
        </el-col>
      </el-row>
    </div>
    <!-- 表格编辑和新增的模态框 -->
    <el-dialog :title="title" :visible.sync="dialogVisibleEdit" width="600px" :append-to-body="true">
      <el-form :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="180px">
        <el-form-item v-if="titleFlag" label="微信号" prop="wechat_id">
          <el-input v-trim v-model="ruleForm.wechat_id"></el-input>
        </el-form-item>
        <el-form-item label="旺旺号" prop="buyer_nick">
          <el-input v-trim v-model="ruleForm.buyer_nick"></el-input>
        </el-form-item>
        <el-form-item label="绑定微信" prop="head_id">
          <el-input v-trim v-model="ruleForm.head_id"></el-input>
        </el-form-item>
        <el-form-item label="生日" prop="birth">
          <!-- <el-input v-trim v-model="ruleForm.birth"></el-input> -->
          <el-date-picker type="date" placeholder="选择日期" value-format="yyyy-MM-dd" v-trim v-model="ruleForm.birth" style="width: 100%;"></el-date-picker>
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-select v-trim v-model="ruleForm.gender" placeholder="请选择" style="width:100%;">
            <el-option value="男">男</el-option>
            <el-option value="女">女</el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="地区" prop="area">
          <el-input v-trim v-model="ruleForm.area"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleEdit = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaEdit">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 新增标签的模态框 -->
    <el-dialog title="新增标签" :visible.sync="dialogVisibleLabel" width="800px" :append-to-body="true" class="addLabelDia">
      <div>
        <el-collapse v-trim v-model="activeNamesLabel">
          <el-collapse-item v-for="(item,index) in labelList" :key="index" :title="item.label_group_name" :name="item.label_group_id">
            <el-tag class="mg_5 cp" size="mini" v-for="(a,b) in item.include_labels" :key="b" :type="a.checked?'success':'info'" @click.native="a.checked?cancelTag(item.label_group_id,a.label_id):chooseTag(item.label_group_id,a.label_id)">{{a.label_name}}</el-tag>
          </el-collapse-item>
        </el-collapse>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleLabel = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaSureLabel">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 新增备注 -->
    <el-dialog title="新增备注" :visible.sync="dialogVisibleRemark" width="600px" :append-to-body="true">
      <el-form :model="ruleFormRemark" ref="ruleFormRemark" :rules="rulesRemark" label-position="right" label-width="130px">
        <el-form-item label="备注" prop="remark">
          <el-input :rows="4" v-trim v-model="ruleFormRemark.remark" type="textarea" placeholder="请输入内容"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRemark = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaSureRemark">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import waves from "@/directive/waves"; // Waves directive
import OakCrmGoods from "./components/oakCrmGoods";
import Contextmenu from "@/components/Contextmenu";
import { parseTime } from "@/utils/index";
import { GetShopByUser } from "@/api/common"; // 获取用户店铺
import {
  GetCrmCustomerInfo, // 获取用户详情列表信息
  AddCrmCustomerInfo, // 新增接口
  CrmAllLabel, // 获取所有标签的接口
  CrmLabelsByBuyerNick, // 根据旺旺获取标签信息
  CrmDeleteCustomerCrm, // 删除客户标签
  GetCrmAddCustomerLabels, // 新增客户标签的确定按钮
  GetCrmRemarkByCondition, // 根据旺旺获取备注信息
  GetCrmAddCustomerRemark, // 新增确定备注信息
  CrmCustomerEdit, // 编辑确定按钮
  GetCrmCustomerEditId, // 编辑回显的数据
  GetShopLabelCountByCondition,
  CrmCustomerDetailTab // 详情页面的接口
} from "@/api/customer";
// crm客户标签
export default {
  name: "oakCrmLabel",
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: { OakCrmGoods, Contextmenu },
  data() {
    return {
      activeTableRow: {},
      title: "", // 新增,编辑
      titleName: 0, // 区别新增编辑
      titleFlag: false, // 新增编辑的微信号是否显示
      activeName: "first", // 详情的tab
      dialogVisibleEdit: false, // 表格编辑和新增的模态框
      dialogVisibleDetail: false, //表格详情的模态框
      dialogVisibleLabel: false, // 新增标签的模态框
      dialogVisibleRemark: false, // 新增备注的模态框
      labelFlag: false, // 标签的展示
      remarkLabel: false, // 备注的展示
      labels: [], // 标签的列表
      // 编辑的模态框信息
      ruleForm: {
        id: "", // id
        wechat_id: "", // 微信号
        buyer_nick: "", // 旺旺号码
        head_id: "", // 绑定微信
        birth: "", // 生日
        gender: "", // 客户性别
        area: "" // 地区
      },
      // 新增的校验
      rules: {
        wechat_id: [
          { required: true, message: "请填写微信号", trigger: "blur" }
        ],
        head_id: [
          { required: true, message: "请填写绑定微信号", trigger: "blur" }
        ]
      },
      // 备注的列表
      listRemark: [],
      // 新增备注的文本框
      ruleFormRemark: {
        remark: ""
      },
      remarkBuyer_nick: "", // 备注需要旺旺号
      // 新增备注的校验方法
      rulesRemark: {
        remark: [{ required: true, message: "请填写备注信息", trigger: "blur" }]
      },
      buyer_nickDetail: "", // 详情旺旺号
      shop_noDetail: "", // 店铺详情值
      listQuery: {
        shop_no: "", // 店铺
        wechat_id: "", // 微信号
        buyer_nick: "" // 客户网名
      },
      shopList: [], // 用户店铺信息
      listLoading: false, // 加载的loading
      tableKey: 0,
      list: [],
      // 折叠面板
      activeNamesLabel: [1, 2, 3, 4],
      //所有标签展示
      labelList: [],
      // 店铺订单以及所有订单传值给子组件
      querySb: {},
      num: 0 //店铺被打标数
    };
  },
  created() {
    this.getInfo();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  filters: {
    capitalize(value) {
      if (!value) return "";
      return value.replace(/T/g, " ");
    }
  },
  methods: {
    // 获取用户店铺
    getInfo() {
      GetShopByUser().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 获取表格列表
    getCusList(param) {
      this.listLoading = true;
      GetCrmCustomerInfo(param).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          // 当列表数据为空的时候提醒去新增
          if (this.list.length == 0) {
            this.$message({
              type: "warning",
              message: "该信息暂未收录，请新增用户！"
            });
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // enter查找搜索按钮
    handleFilter() {
      // 店铺必选，微信号和昵称至少输入一个条件
      const { wechat_id, buyer_nick, shop_no } = this.listQuery;
      if (shop_no && (wechat_id || buyer_nick)) {
        // 点击搜索重新搜索
        this.labelFlag = false;
        this.remarkLabel = false;
        this.activeName = "first";
        this.querySb = { shop_no: "", buyer_nick: "" };
        this.getCusList(this.listQuery);
      } else {
        return this.$message({
          type: "error",
          message: "店铺必选，微信号和昵称至少输入一个条件"
        });
      }
    },
    // 获取打标数
    getNum() {
      if (this.listQuery.shop_no)
        GetShopLabelCountByCondition({ shop_no: this.listQuery.shop_no }).then(
          res => {
            if (res.data.res_status_code == 0) {
              this.num = res.data.res_content;
            } else {
              return this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          }
        );
    },
    // 点击新增按钮
    handleAdd() {
      this.title = "新增";
      this.titleName = 0;
      this.titleFlag = true;
      this.dialogVisibleEdit = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields(); // 打开之前清空一次
        if (this.list.length == 0) {
          this.ruleForm.wechat_id = this.listQuery.wechat_id; // 微信号
          this.ruleForm.buyer_nick = this.listQuery.buyer_nick; // 旺旺号
        }
      });
    },
    // 点击表格中的旺旺号码
    handleDisplay(row) {
      const { buyer_nick } = row;
      // 判断是否有旺旺号，没有则不显示下面内容，有则调用接口
      if (buyer_nick) {
        this.remarkBuyer_nick = row.buyer_nick;
        this.labelFlag = true;
        this.remarkLabel = true;
        this.handleGetAllLabel(buyer_nick);
        this.handleGetAllRemark(buyer_nick);
        let obj = {
          shop_no: this.listQuery.shop_no,
          buyer_nick: buyer_nick
        };
        //旺旺订单
        this.querySb = Object.assign({}, obj); // copy
      } else {
        return;
      }
    },

    // 获取全部备注的方法
    handleGetAllRemark(buyer_nick) {
      GetCrmRemarkByCondition({ buyer_nick }).then(res => {
        if (res.data.res_status_code == 0) {
          this.listRemark = res.data.res_content;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 根据旺旺获取标签的方法
    handleGetAllLabel(buyer_nick) {
      CrmLabelsByBuyerNick({ buyer_nick }).then(res => {
        if (res.data.res_status_code == 0) {
          this.labels = res.data.res_content;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 删除标签
    handleClose(buyer_nick, label_ids) {
      this.$confirm("确定删除该标签吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          CrmDeleteCustomerCrm({ buyer_nick, label_ids: [label_ids] }).then(
            res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "删除成功！"
                });
                this.handleGetAllLabel(buyer_nick);
              } else {
                return this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            }
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    // 表格编辑
    handleTableEdit(row) {
      this.title = "编辑";
      this.titleName = 1;
      this.titleFlag = false;
      this.dialogVisibleEdit = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields(); // 打开之前清空一次
      });
      GetCrmCustomerEditId({ id: row.id }).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.ruleForm.id = data.id; // id
          this.ruleForm.buyer_nick = data.buyer_nick; // 旺旺号
          this.ruleForm.head_id = data.head_id; // 绑定微信号
          this.ruleForm.birth = data.birth; // 生日
          this.ruleForm.gender = data.gender; // 性别
          this.ruleForm.area = data.area; // 地区
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },

    handleTabClick(tab, event) {
      // 单个订单
    },
    // 模态框新增编辑确定按钮
    handleDiaEdit() {
      // 判断必填项
      this.$refs["ruleForm"].validate(valid => {
        const {
          id,
          wechat_id,
          buyer_nick,
          head_id,
          birth,
          gender,
          area
        } = this.ruleForm;
        if (valid) {
          if (this.titleName == 0) {
            //调用新增确定的接口
            AddCrmCustomerInfo({
              wechat_id,
              buyer_nick,
              head_id,
              birth,
              gender,
              area
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "新增成功！"
                });
                // 关闭编辑模态框
                this.dialogVisibleEdit = false;
                // 更新列表
                this.getCusList(this.listQuery);
              } else {
                return this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          } else {
            CrmCustomerEdit({
              id,
              buyer_nick,
              head_id,
              birth,
              gender,
              area
            }).then(res => {
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "编辑成功！"
                });
                // 关闭编辑模态框
                this.dialogVisibleEdit = false;
                // 更新列表
                this.getCusList(this.listQuery);
              } else {
                return this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          }
        } else {
          return false;
        }
      });
    },
    // 获取所有标签的方法
    handleAddGetAllLabel() {
      CrmAllLabel({}).then(res => {
        if (res.data.res_status_code == 0) {
          this.labelList = res.data.res_content;
          let list = [];
          this.labelList.forEach(item => {
            list.push(item.label_group_id);
          });
          this.activeNamesLabel = list;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 点击新增标签的按钮
    handleAddLabel() {
      this.dialogVisibleLabel = true;
      this.handleAddGetAllLabel();
    },
    // 取消标签的按钮
    cancelTag(groupId, id) {
      let labelList = Object.assign(this.labelList, {});
      labelList.forEach((item, index) => {
        // 如果是当前数组的id，让当前组的下面的值取消选中
        if (groupId == item.label_group_id) {
          let includeLabel = item.include_labels;
          includeLabel.forEach((a, b) => {
            if (a.label_id == id) {
              this.$set(a, "checked", false);
            }
          });
        }
      });
      this.labelList = Object.assign(labelList, {});
    },
    // 选择标签的按钮
    chooseTag(groupId, id) {
      let labelList = Object.assign(this.labelList, {});
      labelList.forEach((item, index) => {
        // 如果是当前组的id，让当前组的下面的值进行选中
        if (groupId == item.label_group_id) {
          let includeLabel = item.include_labels;
          includeLabel.forEach((a, b) => {
            if (a.label_id == id) {
              this.$set(a, "checked", true);
            }
          });
        }
      });
      this.labelList = Object.assign(labelList, {});
    },
    // 点击新增标签确定的按钮
    handleDiaSureLabel() {
      // 获取选中的标签名称
      let label_id = [];
      this.labelList.forEach((item, index) => {
        item.include_labels.forEach((a, b) => {
          if (a.checked) {
            label_id.push(a.label_id);
          }
        });
      });
      GetCrmAddCustomerLabels({
        buyer_nick: this.remarkBuyer_nick,
        label_ids: label_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "新增成功！"
          });
          // 关闭模态框
          this.dialogVisibleLabel = false;
          this.handleGetAllLabel(this.remarkBuyer_nick);
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 点击新增备注按钮
    handleAddRemark() {
      this.dialogVisibleRemark = true;
      this.$nextTick(() => {
        this.$refs["ruleFormRemark"].resetFields(); // 打开之前清空一次
        // 默认让最新的一条数据放到备注框中
        if (this.listRemark.length != 0) {
          this.ruleFormRemark.remark = this.listRemark[0].remark;
        }
      });
    },
    // 点击新增备注确定按钮
    handleDiaSureRemark() {
      this.$refs["ruleFormRemark"].validate(valid => {
        if (valid) {
          // 调用点击备注的确定按钮
          GetCrmAddCustomerRemark({
            buyer_nick: this.remarkBuyer_nick,
            remark_content: this.ruleFormRemark.remark
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "新增成功！"
              });
              // 关闭模态框,再次获取全部备注
              this.dialogVisibleRemark = false;
              this.handleGetAllRemark(this.remarkBuyer_nick);
            } else {
              return this.$message({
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
    parseTime(row, column) {
      if (column.property == "last_order") return parseTime(row.last_order);
      if (column.property == "create_time") return parseTime(row.create_time);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
</script>

<style scoped>
.content .con-label {
  height: 600px;
  border-right: 1px solid #ebeef5;
}
.el-row .el-tag {
  margin-left: 5px;
  margin-top: 5px;
}
.addLabel {
  margin: 5px 5px;
}
.con_right .keyWordClass {
  padding: 5px;
}
.keyWordAdd {
  padding: 5px;
}
.keyWordAdd .beizhu {
  margin-top: 10px;
  padding-left: 5px;
}
.record {
  max-height: 490px;
  overflow: auto;
}
.record div {
  margin-top: 10px;
}
.mt-10 {
  margin-top: 10px;
}
.ml-10 {
  margin-left: 10px;
}
.plr-10 {
  padding: 0 10px;
}
.pl-10 {
  padding-left: 10px;
}
.content .specific {
  border: 1px solid #ebeef5;
}
.content .label {
  padding: 10px;
  line-height: 30px;
}
.con-label {
  position: relative;
}
/* .labelDiv .addButton{
        width:100%;
        position: absolute;
        left:0;
        bottom:0;
    } */
.addLabelDia >>> .el-dialog__body {
  padding: 15px 20px;
  max-height: 500px;
  overflow: auto;
}
.addLabelDia >>> .el-collapse-item__header {
  height: 36px;
  line-height: 36px;
}
.addLabelDia >>> .el-collapse-item__arrow {
  line-height: 36px;
}
.addLabelDia >>> .el-collapse-item__content {
  padding-bottom: 15px;
}
</style>
