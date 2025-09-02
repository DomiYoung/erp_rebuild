<template>
  <div>
    <el-table v-loading="listLoading" :key="0" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
      <el-table-column label='操作' width="70" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.id && account_no=='NA'" style="color:#F56C6C" @click="deleteContract(scope.$index,scope.row)" >删除</span>
          <span v-if="scope.row.renew === 1 && account_no!=='NA'" style="color:#71a9b2" @click="handleNoRenewal(scope.$index,scope.row)">不续签</span>
        </template>
      </el-table-column>
      <el-table-column label='合同编号' width="160" prop='contract_no' align="left">
        <template slot-scope="scope">
          <ContractFile v-if="scope.row.id" :contractNo="scope.row.contract_no" :canEdit="false" />
          <el-input v-if="!scope.row.id" placeholder="请输入合同号" type="text" v-trim v-model="scope.row.contract_no" @change="chooseContract_no"></el-input>
        </template>
      </el-table-column>
      <el-table-column label='合同名称' width="220" prop='esign_name' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">{{ scope.row.esign_name}}</span>
          <el-select v-if="!scope.row.id" v-trim v-model="scope.row.esign_name" filterable remote reserve-keyword placeholder="请输入合同名称" :remote-method="remoteMethod" @change="chooseEsign_name" :loading="loading">
            <el-option v-for="item in options" :key="item.id" :label="'【'+item.status_name+'】'+item.esign_name+'【'+parseTime(item.start_sign_time,'{y}-{m}-{d}')+'至'+parseTime(item.expire_time,'{y}-{m}-{d}')+'】'" :value="item.esign_name">
            </el-option>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label='合同状态' width="90" prop='status_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.status_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='签署方' min-width="200" prop='signatory' align="left">
        <template slot-scope="scope">
          <div v-if="scope.row.signatory">
            <p class="mg_0" v-for="(item,index) in scope.row.signatory.split('_')" :key="index">
              {{role[index]}}: {{item}}
            </p>
          </div>
        </template>
      </el-table-column>
      <el-table-column label='合同金额' width="90" prop='contract_amout' align="right">
        <template slot-scope="scope">
          <div v-if="scope.row.id">
            <span v-if="scope.row.contract_amout == 0">框架合同</span>
            <span v-else>{{ amountFormat(scope.row.contract_amout)}}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label='合同有效期' width="170" prop='start_sign_time' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.id">{{ parseTime(scope.row.start_sign_time,'{y}-{m}-{d}')}}</span>
          <span v-if="scope.row.id">至</span>
          <span v-if="scope.row.id">{{ parseTime(scope.row.expire_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='合同类型' width="110" prop='country_type' align="center">
        <template slot-scope="scope">
            <div v-if="scope.row.id">
              <!-- status !== '00' -->
              <div v-if="account_no!=='NA'">
                <div v-if="!isCanEdit">
                  <el-tag v-if="scope.row.country_type == 1">境内</el-tag>
                  <el-tag v-if="scope.row.country_type == 2" type="success">境外</el-tag>
                  <el-tag v-if="scope.row.country_type == 3" type="warning">补充协议</el-tag>
                </div>
                <div v-if="isCanEdit">
                  <el-select v-trim v-model='scope.row.country_type' style="width:100%" clearable filterable placeholder='合同类型'>
                    <el-option v-for="item in typeContract" :key="item.value" :label="item.name" :value="item.value">
                    </el-option>
                  </el-select>
                </div>
              </div>
              <div v-else>
                <el-select v-trim v-model='scope.row.country_type' style="width:100%" clearable filterable placeholder='合同类型'>
                  <el-option v-for="item in typeContract" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>  
              </div>
            </div>
        </template>
      </el-table-column>
      <el-table-column label='创建人' width="100" prop='create_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span><br/>
          <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
import { 
    GetContractListByNo, // 获取详情接口
    SetContractAccountLinkById, // 不续签
} from "@/api/account";
import waves from "@/directive/waves"; // Waves directive
import checkPermission from "@/utils/permission"; // 权限判断函数
import { parseTime, amountFormat } from "@/utils/index";
import UploadFile from "@/components/UploadFile";
import ContractFile from "@/components/ContractFile";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "chooseMain",
  components: { Pagination, UploadFile, ContractFile },
  directives: { waves },
  props: {
    // 是否显示title
    isShowTitle: {
      type: Boolean,
      default: true
    },
    // 是否可以编辑
    isCanEdit: {
      type: Boolean,
      default: true
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    // 合同表格list
    list:{
        type:[Array],
        default:() => []
    },
    status:{
      type:String,
    },
    account_no:{
      type:String,
      default:''
    }
  },
  data() {
    return {
      contractIds:'',
      listLoading: false,
      role: ["甲方", "乙方", "丙方", "丁方"],
      loading: true,
      options: [],
      typeContract:[
        {
            name:'境内',
            value:1
        },
        {
            name:'境外',
            value:2
        },
        {
            name:'补充协议',
            value:3
        }

      ]
    };
  },
  created() {
    // 获取信息
  },
  mounted() { 
    this.updateContractNo()
  },
  methods: {
    //  搜索合同号
    chooseContract_no(i) {
      if (i) {
        GetContractListByNo({
          contract_no: i,
          page_size: 50,
          page_no: 1
        }).then(response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            if (response.data.res_content.data_list.length > 0) {
              if (
                this.contractIds.indexOf(
                  response.data.res_content.data_list[0].id
                ) > -1
              ) {
                this.$set(this.list[this.list.length - 1], "contract_no", "");
                this.$message({
                  type: "error",
                  message: "当前合同号已关联客户，不可重复添加！"
                });
              } else {
                this.$set(
                  this.list,
                  this.list.length - 1,
                  response.data.res_content.data_list[0]
                );
                this.list.push({
                  id: "",
                  contract_no: "",
                  esign_name: "",
                  country_type:'',
                });
                this.updateContractNo();
              }
            } else {
              this.$message({
                type: "error",
                message: "此合同号不存在"
              });
            }
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      }
    },
    //  模糊 搜索合同名称
    remoteMethod(i) {
      if (i !== "") {
        this.loading = true;
        GetContractListByNo({
          esign_name: i,
          page_size: 50,
          page_no: 1
        }).then(response => {
          this.loading = false;
          if (response.data.res_status_code == 0) {
            this.options = response.data.res_content.data_list;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      } else {
        this.loading = false;
        this.options = [];
      }
    },
    chooseEsign_name(i) {
      this.options.forEach((element, index) => {
        if (element.esign_name == i) {
          if (this.contractIds.indexOf(element.id) > -1) {
            this.$set(this.list[this.list.length - 1], "esign_name", "");
            this.$message({
              type: "error",
              message: "当前合同号已关联客户，不可重复添加！"
            });
          } else {
            if(element.country_type === 0){
              element.country_type = '';
            }
            this.$set(this.list, this.list.length - 1, element);
            this.list.push({
              id: "",
              contract_no: "",
              esign_name: "",
              country_type:''
            });
            this.updateContractNo();
          }
        }
      });
    },
    // 删除
    deleteContract(i, item) {
      this.list.splice(i, 1);
      this.updateContractNo();
    },
    // 不续签
    handleNoRenewal(i,item){
      SetContractAccountLinkById({
        id:item.link_id
      }).then(res => {
        if(res.data.res_status_code == 0){
          this.$message({
            type:'success',
            message:'操作成功'
          })
          this.$set(item,'renew',res.data.res_content);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
    updateContractNo() {
      let nos = [];
      this.list.forEach(element => {
        if (element.id) {
          nos.push(element.id);
        }
      });
      this.contractIds = nos.join(",");
    },
    parseTime,
    amountFormat,
    checkPermission
  },
  watch: {
      isCanEdit(newValue,oldValue){
        if(newValue){
          this.list.push({
            id: "",
            contract_no: "",
            esign_name: "",
            country_type:''
          });
        }else{
          this.list.pop();
        } 
      },
  }
};
</script>

