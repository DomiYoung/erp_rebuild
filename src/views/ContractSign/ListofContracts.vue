<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.contract_no" placeholder="合同编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.esign_name" placeholder="合同名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.name" placeholder="系统合同名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.offline" filterable placeholder="合同类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in offlineList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.type" multiple filterable placeholder="类别" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in statusList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.expirein" clearable filterable placeholder="合同到期时间" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in dueTimeList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.tag" clearable filterable placeholder="标签" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in tagList" :key="item.code" :label="item.description" :value="item.code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.cretor" placeholder="创建人" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.remark" placeholder="备注" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.signatory" placeholder="签署方" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.ignore_deleted" :true-label="1" :false-label="0" label="不看已删除" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <div v-if="!dialogVisible" class="inline-block">
        <el-button v-waves v-if="checkPermissionByMeta('InitiateSigning',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-edit-outline" @click="handleInitiating">发起签署</el-button>
        <el-button v-waves v-if="checkPermissionByMeta('uploadContract',this.$route.meta.page_functions)=='9'" class="filter-item" type="primary" icon="el-icon-upload2" @click="handlePaPerContract">上传纸质合同</el-button>
        <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" class="filter-item" type="primary" @click="handleExportExcel">导出excel</el-button>
        <el-button v-waves :disabled="itemRowList.length <= 0" class="filter-item" type="primary" icon="el-icon-download" @click="handleExportContract">导出合同</el-button>
      </div>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @selection-change="handleSelectionChange"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column type="selection" align="center" width="40"/>
      <el-table-column label="合同编号" sortable="custom" width="150" prop="contract_no" align="left" fixed>
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              <ContractFile :contract-no="scope.row.contract_no" :can-edit="false" />
            </div>
            <span v-if="scope.row.file_type_code == 1" title="电子合同">
              <svg-icon class-name="electronicArchives" icon-class="electronicArchives" />
            </span>
            <span v-if="scope.row.file_type_code == 2" title="纸质合同">
              <svg-icon class-name="registrationPaper" icon-class="registrationPaper" />
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="合同名称" sortable="custom" width="200" prop="esign_name" align="left" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.esign_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="系统合同名称" sortable="custom" width="250" prop="name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="类别" sortable="custom" width="90" prop="contract_type" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.contract_type }}</span>
        </template>
      </el-table-column>
      <el-table-column label="标签" sortable="custom" width="90" prop="tag" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.tag">
            <el-tag v-for="(item,i) in scope.row.tag.split(',')" :key="i" style="margin-left:5px">{{ item }}</el-tag>
          </span>
        </template>
      </el-table-column>
      <el-table-column label="合同状态" sortable="custom" width="120" prop="status" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.status }}</span>
        </template>
      </el-table-column>
      <el-table-column :min-width="150" label="备注" sortable="custom" show-overflow-tooltip prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="签署方" sortable="custom" width="200" prop="signatory" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.signatory }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" sortable="custom" width="100" prop="amount" align="right">
        <template slot-scope="scope">
          <span v-if="scope.row.amount == 0">框架合同</span>
          <span v-else>{{ amountFormat(scope.row.amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同有效期" sortable="custom" width="170" prop="start_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.start_time,'{y}-{m}-{d}') }}</span>至
          <span>{{ parseTime(scope.row.expire_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主合同号" sortable="master_contract_no" width="170" prop="start_time" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.master_contract_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" sortable="custom" width="120" prop="create_user" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user }}</span><br/>
          <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" sortable="custom" width="120" prop="update_user" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user }}</span><br/>
          <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.status_code != 1" size="mini" icon="el-icon-s-promotion" @click.native="handleProcess(activeTableRow)">
          <span>发起流程</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.file_type_code == 2 || activeTableRow.status_code == 5" size="mini" icon="el-icon-view" @click.native="handleEdit(activeTableRow)">
          <span>{{ (activeTableRow.status_code == 1 || activeTableRow.status_code == 12)?'编辑':'查看详情' }}</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status_code != 1" size="mini" icon="el-icon-circle-close" @click.native="handleToVoid(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('filingAudit',this.$route.meta.page_functions)=='9'" :disabled="!activeTableRow.is_force_delete" size="mini" icon="el-icon-delete" @click.native="handleforceDelete(activeTableRow)">
          <span>强制删除</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status_code != 4" size="mini" icon="el-icon-refresh-left" @click.native="handleRevoke(activeTableRow)">
          <span>撤销</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status_code != 4" size="mini" icon="el-icon-document" @click.native="handleSignList(activeTableRow)">
          <span>签署人列表</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('renewal',this.$route.meta.page_functions)=='9'" :disabled="activeTableRow.status_code != 5" size="mini" icon="el-icon-edit-outline" @click.native="handleRenewal(activeTableRow)">
          <span>续签</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('filingAudit',this.$route.meta.page_functions)=='9'" :disabled="activeTableRow.status_code != 11" size="mini" icon="el-icon-wallet" @click.native="handleFile(activeTableRow)">
          <span>归档审核</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.file_type_code == 1 ? true:(checkPermissionByMeta('filingAudit',this.$route.meta.page_functions)!='9' && activeTableRow.status_code != 11)" size="mini" icon="el-icon-edit" @click.native="handleEditPaper(activeTableRow)">
          <span>纸质合同编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status_code!=2" size="mini" icon="el-icon-edit-outline" @click.native="handleUpdateStatus(activeTableRow)">
          <span>同步状态</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEditRemark(activeTableRow)">
          <span>备注</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="(activeTableRow.status_code!=5&&activeTableRow.status_code!=8)||activeTableRow.master_contract_no" size="mini" icon="el-icon-plus" @click.native="handleAddMain(activeTableRow)">
          <span>关联主合同</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleViewRelation(activeTableRow)">
          <span>查看关联合同</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 上传纸质合同 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisiblePaPer" :append-to-body="true" title="上传纸质合同" top="5vh" width="70%">
      <el-form ref="formPaper" :model="formPaper" :rules="rulesPaper" class="ruleFormPaper" label-position="right" label-width="110px">
        <el-form-item label="合同名称" prop="name">
          <el-input v-trim v-model="formPaper.name" class="w100" placeholder="请输入合同名称" show-word-limit maxlength="50"/>
        </el-form-item>
        <el-form-item label="" prop="country_type">
          <el-switch v-trim v-model="formPaper.country_type" active-value="2" active-color="#13ce66" inactive-color="#409eff" inactive-value="1" active-text="境外" inactive-text="境内"/>
        </el-form-item>
        <el-form-item label="合同模板" prop="template_ids">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleSeleTemplate">选择模板</el-button>
        </el-form-item>
        <el-form-item label="">
          <el-table ref="tableTemplate" :data="tableTemplateList" :height="200" border fit stripe highlight-current-row header-cell-class-name="headerstyle">
            <el-table-column width="180" label="操作" align="center" fixed>
              <template slot-scope="scope">
                <el-button size="mini" type="danger" @click="handleDeleteTemplate(scope.row)">删除</el-button>
              </template>
            </el-table-column>
            <el-table-column label="合同名称" width="300" prop="name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="类别" width="140" prop="type" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="标签" width="130" prop="tag" align="center">
              <template slot-scope="scope">
                <el-tag>{{ scope.row.tag }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="描述" min-width="160" prop="remark" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.remark }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item label="合同金额" prop="contract_amout">
          <el-input v-trim v-model="formPaper.contract_amout" placeholder="请输入合同金额" type="number" style="width:300px;"/>
        </el-form-item>
        <el-form-item label="签署方">
          <p style="margin:0">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddSignatory">新增</el-button>
          </p>
          <el-table v-loading="listLoadingSignatory" ref="tableSignatory" :data="listSignatory" :height="250" border fit stripe highlight-current-row style="margin-top:10px;width: 100%;" header-cell-class-name="headerstyle">
            <el-table-column width="180" label="操作" fixed align="center">
              <template slot-scope="scope">
                <el-button size="mini" @click="handleEditSignatory(scope.$index, scope.row)">编辑</el-button>
                <el-button size="mini" type="danger" @click="handleDeleteSignatory(scope.$index, scope.row)">删除</el-button>
              </template>
            </el-table-column>
            <el-table-column label="角色名称" width="110" fixed prop="roleName" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.roleName }}</span>
              </template>
            </el-table-column>
            <el-table-column label="经办人姓名" width="160" prop="name" fixed align="left">
              <template slot-scope="scope">
                <div class="flex_between_center">
                  <div>
                    <span>{{ scope.row.name }}</span>
                    <a :href="scope.row.verify_url"  v-if="scope.row.verify_url" target="_blank">
                      <span style="text-decoration: underline;color:#4D939F;cursor:pointer">实名认证</span>
                    </a>
                  </div>
                  <div>
                    <span v-if="scope.row.sign_type == 1" title="个人">
                      <svg-icon class-name="personalText" style="font-size:20px;vertical-align: middle;" icon-class="personalText" />
                    </span>
                    <span v-if="scope.row.sign_type == 2" title="企业">
                      <svg-icon class-name="enterpriseText" style="font-size:20px;vertical-align: middle;" icon-class="enterpriseText" />
                    </span>
                    <i v-if="scope.row.verify_url" class="el-icon-more addcolor" title="待认证"></i>
                    <i v-else class="el-icon-success minuscolor" title="认证通过"></i>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="手机号" width="120" prop="mobile" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.mobile | capitalPhone }}</span>
              </template>
            </el-table-column>
            <el-table-column label="邮箱" width="160" prop="email" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.email | capitalEmail }}</span>
              </template>
            </el-table-column>

            <el-table-column label="公司名称" width="140" prop="org_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.orgname }}</span>
              </template>
            </el-table-column>
            <el-table-column label="工商注册号/企业信用代码" width="160" prop="org_code" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.orgno }}</span>
              </template>
            </el-table-column>
            <el-table-column label="所需企业章" width="140" prop="org_seal" align="left">
              <template slot-scope="scope">
                <span v-if="scope.row.seal == 1">企业章 / 法定代表人章</span>
              </template>
            </el-table-column>
            <el-table-column :min-width="160" label="备注" prop="remark" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.remark }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item label="合同文件" prop="attach_urls">
          <UploadFile :files="formPaper.attach_urls" :accepted-files="'.pdf'" :max-files="9999" :disabled="true" :is-allow="true" @changeFile="changeFile"/>
        </el-form-item>
        <el-form-item label="合同起始日期" prop="start_sign_time">
          <el-date-picker v-trim v-model="formPaper.start_sign_time" type="date" placeholder="合同起始日期" value-format="yyyy-MM-dd" style="width: 280px;"/>
        </el-form-item>
        <el-form-item label="合同到期日期" prop="expire_time">
          <span style="width:20px;">
            <el-tooltip content="此处填写合同中的到期时间，合同到期后，则合同终止" placement="top">
              <i class="el-icon-info"></i>
            </el-tooltip>
          </span>
          <el-date-picker v-trim v-model="formPaper.expire_time" type="date" placeholder="合同到期日期" value-format="yyyy-MM-dd" style="width: 280px;"/>
        </el-form-item>
      </el-form-item></el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisiblePaPer = false">取 消</el-button>
        <el-button type="primary" @click="handlePaperSave">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 模板弹框 -->
    <SeleTemplate :open="openTemplate" :offline="1" :copy-template-list="tableTemplateList" @closeEmit="handleCloseTemplate" @AddTemplateList="handleAddTemplateList"/>
    <!-- 签署方 -->
    <AeSignCommon :open="openSignatory" :ae="ae" :sign-edit-row="signEditRow" :up-type="2" :offline="1" @closeEmit="handleClose" @signComfirmValue="handleSignComfirmValue"/>
    <!-- 查看签署人列表模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleComment" :append-to-body="true" title="签署人列表" width="700px">
      <el-timeline v-loading="loadingComments" style="padding-left: 80px;" class="timeLine">
        <el-timeline-item v-for="(activity, index) in activities" :key="index" :timestamp="activity.name" placement="top">
          <el-card style="padding: 10px 20px;">
            <h4>{{ activity.status }}
              <el-button v-if="activity.status == '已签'" :disabled="activity.flag" style="margin-left:10px;" type="primary" @click="handleReStart(activity)">客户签署位置有误？重新发起</el-button>
            </h4>
            <p>
              <el-link :href="activity.url" target="_blank" style="color: #4D939F;text-decoration:underline">签署地址</el-link>
              <el-button size="mini" type="primary" @click="handleCopy(activity.url)">点击复制</el-button>
            </p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </el-dialog>
    <!-- 归档审核模态框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleCheck" :append-to-body="true" title="审核" width="600px">
      <el-form ref="formCheck" :model="formCheck" :rules="rulesCheck" class="ruleFormCheck" label-position="right" label-width="110px">
        <el-form-item label="审核" prop="check">
          <el-radio v-trim v-model="formCheck.check" label="1">通过</el-radio>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :rows="3" v-model="formCheck.remark" type="textarea" placeholder="请输入备注" style="width:90%;"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleCheck = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveCheck">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 修改备注 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleRemark" :append-to-body="true" title="备注" width="700px">
      <el-form ref="formRemark" :model="formRemark" class="ruleFormRemark" label-position="right" label-width="110px">
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :rows="3" v-model="formRemark.remark" type="textarea" placeholder="请输入备注" style="width:90%;"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRemark = false">取 消</el-button>
        <el-button type="primary" @click="handleSaveRemark">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 关联主合同 -->
    <AddRelationContract ref="addRelationContract" :active-table-row="activeTableRow" @handleFilter="handleFilter"/>
    <!-- 查看关联合同 -->
    <ViewRelationContract ref="viewRelationContract" :active-table-row="activeTableRow" @handleFilter="handleFilter"/>
    <div v-if="dialogVisible" class="flex_end_center">
      <span class="flex_end_center">
        <el-button @click="handleCloseDialog(0)">取 消</el-button>
        <el-button :disabled="itemRowList&&itemRowList.length<1" type="primary" @click="handleCloseDialog(1)">确 定</el-button>
      </span>
    </div>
  </div>
</template>

<script>
import {
  GetTemplateType, // 获取模板类型
  GetSignStatus, // 合同状态options列表
  GetExpireInList, // 到期时间options列表
  GetContractList, // 合同一览列表
  ExportContractList, // 导出Excel
  ExportFlowPdf, // 导出合同
  CancelFlow, // 撤销
  DeleteFlow, // 废除
  ForceDeleteFlow, // 强制删除
  GetFlowSignerStatus, // 查看签署人列表
  CheckOfflineFlow, // 归档审核按钮
  GetFlowInfo, // 编辑纸质合同
  SaveFlow, // 确认保存
  GetContractFilesByNo, // 点击列表查看签署的文件
  ToStartFlow, // 发起流程
  GetTemplateCheckList, // 模板接口
  GetTemplateTag, // 标签options接口
  ReStartFlow, // 重置流程接口
  SetContractRemark, // 编辑备注
  ModifyData
} from '@/api/contractSign'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import AeSignCommon from './components/AeSignCommon' // 签署方
import ContractFile from '@/components/ContractFile'
import SeleTemplate from './components/SeleTemplate' // 模板选择
import AddRelationContract from './components/AddRelationContract' // 添加主合同
import ViewRelationContract from './components/ViewRelationContract' // 查看关联合同
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ListofContracts',
  components: {
    Pagination,
    UploadFile,
    Contextmenu,
    AeSignCommon,
    ContractFile,
    SeleTemplate, AddRelationContract, ViewRelationContract
  },
  directives: { waves },
  filters: {
    capitalPhone(value) {
      if (!value) return ''
      const s = value.substr(0, 3)
      const t = value.substr(value.length - 4)
      return s + '****' + t
    },
    capitalEmail(value) {
      if (!value) return ''
      const s = value.substr(0, 1)
      const t = value.substr(value.indexOf('@') - 1)
      return s + '*********' + t
    }
  },
  mixins: [resizableTableMixin],
  props: {
    dialogVisible: {
      type: Boolean
    }
  },
  data() {
    const validatePass = (rule, value, callback) => {
      const reg = /((^[1-9]\d*)|^0)(\.\d{1,2}){0,1}$/
      if (value === '') {
        callback(new Error('请输入合同金额'))
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的数字金额'))
      } else {
        callback()
      }
    }
    return {
      loadingComments: false, // 签署人列表
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      loading: true,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        type: [],
        ignore_deleted: 1
      }, // 搜索条件
      list: [],
      tagList: [],
      itemRowList: [], // 多选框选择list
      statusList: [], // 状态option
      typeList: [], // 类别option
      tableTemplateList: [], // 合同模板表格
      openTemplate: false, // 打开模板弹窗
      dueTimeList: [], // 到期时间option
      // 上传纸质合同
      dialogVisiblePaPer: false,
      formPaper: {
        id: null,
        name: '', // 名称
        contract_amout: '', // 合同金额
        attach_urls: '', // 合同文件
        expire_time: this.handleSetExpire(), // 合同到期日期
        start_sign_time: this.parseTime(new Date(), '{y}-{m}-{d}'), // 合同起始日期
        signatory_list: [], // 签署人列表
        verify_url: '', // 实名url
        country_type: '2' // 境内1 境外2
      },
      rulesPaper: {
        name: [{ required: true, message: '请输入合同名称', trigger: 'blur' }],
        attach_urls: [
          { required: true, message: '请选择附件', trigger: 'change' }
        ],
        contract_amout: [
          { validator: validatePass, required: true, trigger: 'blur' }
        ],
        expire_time: [
          { required: true, message: '请选择合同到期日', trigger: 'change' }
        ],
        start_sign_time: [
          { required: true, message: '请选择合同起始日期', trigger: 'change' }
        ]
      },
      // !上传纸质签署方list
      listSignatory: [],
      listLoadingSignatory: false,
      roleNameList: [
        '甲方',
        '乙方',
        '丙方',
        '丁方',
        '戊方',
        '己方',
        '庚方',
        '辛方',
        '壬方',
        '癸方',
        '子',
        '丑',
        '寅',
        '卯',
        '辰',
        '巳',
        '午',
        '未',
        '申',
        '酉',
        '戌',
        '亥'
      ], // 角色名称list
      ae: null, // todo区分纸质合同新增或者编辑
      signEditRow: {}, // todo签署方编辑需要传入数据
      openSignatory: false, // todo打开新增纸质签署
      dialogVisibleComment: false, // 查看签署人列表模态框
      activities: [],
      dialogVisibleCheck: false, // 归档审核
      formCheck: {
        check: '1',
        remark: '' // 备注
      }, // 归档审核
      rulesCheck: {}, // 归档审核校验
      exportExcelFlag: false, // 导出excel时间慢
      offlineList: [
        {
          label: '电子合同',
          value: '0'
        },
        {
          label: '纸质合同',
          value: '1'
        }
      ],
      dialogVisibleRemark: false, // 备注模态框
      formRemark: {
        remark: ''
      }
    }
  },
  created() {
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name))
    }
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    // 点击编辑备注
    handleEditRemark(item) {
      this.dialogVisibleRemark = true
      this.formRemark.remark = item.remark
    },
    // 编辑备注确定
    handleSaveRemark() {
      SetContractRemark({
        flowid: this.activeTableRow.id,
        remark: this.formRemark.remark
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.getList()
          this.dialogVisibleRemark = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击复制按钮
    handleCopy(data) {
      this.copy(data)
    },
    copy(data) {
      const url = data
      const oInput = document.createElement('input')
      oInput.value = url
      document.body.appendChild(oInput)
      oInput.select() // 选择对象;
      document.execCommand('Copy') // 执行浏览器复制命令
      this.$message({
        message: '复制成功',
        type: 'success'
      })
      oInput.remove()
    },
    // 重新发起签署
    handleReStart(item) {
      this.$set(item, 'flag', true)
      ReStartFlow({
        flowid: this.activeTableRow.id
      }).then(res => {
        this.$set(item, 'flag', false)
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '重新发起成功'
          })
          this.dialogVisibleComment = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 增加合同到期日期时间设置一年后
    handleSetExpire() {
      const d2 = new Date()
      d2.setFullYear(d2.getFullYear() + 1)
      d2.setDate(d2.getDate() - 1)
      return this.parseTime(d2, '{y}-{m}-{d}')
    },
    handleFilter() {
      this.getList()
    },
    // 选择纸质合同模板
    handleSeleTemplate() {
      this.openTemplate = true
    },
    // 关闭模板框
    handleCloseTemplate(e) {
      this.openTemplate = e
    },
    // 删除选择的模板
    handleDeleteTemplate(obj) {
      const index = this.tableTemplateList.indexOf(obj)
      if (index != -1) {
        this.tableTemplateList.splice(index, 1)
      }
    },
    // 纸质合同从里面的选择添加外面的列表中
    handleAddTemplateList(list) {
      this.tableTemplateList = [...this.tableTemplateList, ...list]
    },
    getInfo() {
      // 类别
      GetTemplateType().then(res => {
        if (res.data.res_status_code == 0) {
          this.typeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 状态
      GetSignStatus().then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 到期时间
      GetExpireInList().then(res => {
        if (res.data.res_status_code == 0) {
          this.dueTimeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetTemplateTag().then(res => {
        if (res.data.res_status_code == 0) {
          this.tagList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery))
      const params = Object.assign({}, this.listQuery)
      if (params.type.length > 0) {
        params.type = params.type.join(',')
      } else {
        params.type = ''
      }
      GetContractList(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // TODOs 右击操作
    // 发起流程
    handleProcess(row) {
      this.$confirm('确认发起此合同吗？', '确认发起？', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          ToStartFlow({
            flowid: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '发起成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消发起'
          })
        })
    },
    // 编辑
    handleEdit(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'initiatingSignature',
        query: {
          flowid: row.id,
          status: row.status_code,
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: 'listofContracts'
        }
      })
    },
    // 作废
    handleToVoid(row) {
      this.$confirm('确认删除此合同吗？', '确认删除？', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteFlow({
            flowid: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 强制删除
    handleforceDelete(row) {
      this.$confirm('确认强制删除此合同吗？', '确认删除？', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          ForceDeleteFlow({
            flowid: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
        })
    },
    // 撤销
    handleRevoke(row) {
      this.$confirm(
        '确认撤销此签署流程吗？撤销后流程中止，所有签署无效。',
        '确认撤销？',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          CancelFlow({
            flowid: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '撤销成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消撤销'
          })
        })
    },
    // 签署人列表
    handleSignList(row) {
      this.loadingComments = true
      this.dialogVisibleComment = true
      GetFlowSignerStatus({
        flowid: row.id
      }).then(res => {
        this.loadingComments = false
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          const arr = []
          data.forEach((item, index) => {
            arr.push({
              name: `${this.roleNameList[index]}：${item.name}`,
              status: item.status,
              url: item.url,
              flag: false
            })
          })
          this.activities = arr
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 续签
    handleRenewal(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'initiatingSignature',
        query: {
          flowid: row.id,
          status: row.status_code,
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: 'listofContracts'
        }
      })
    },
    // 归档审核
    handleFile(row) {
      this.dialogVisibleCheck = true
      this.$nextTick(() => {
        this.formCheck.remark = ''
      })
    },
    // TODOs 右键结束
    // 点击归档审核确定按钮
    handleSaveCheck() {
      const flowid = this.activeTableRow.id
      CheckOfflineFlow({
        flowid: flowid,
        remark: this.formCheck.remark
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '归档成功！'
          })
          this.dialogVisibleCheck = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_content
          })
        }
      })
    },
    handleUpdateStatus() {
      ModifyData({
        action_name: 'set_dingtalk_pass',
        contract_no: this.activeTableRow.contract_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击发起签署
    handleInitiating() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'initiatingSignature',
        query: {
          flowid: 0,
          status: '',
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: 'listofContracts'
        }
      })
    },
    changeFile(i) {
      this.formPaper.attach_urls = i
    },
    // 点击上传纸质合同新增
    handlePaPerContract() {
      this.dialogVisiblePaPer = true
      this.tableTemplateList = []
      this.listSignatory = []
      this.$nextTick(() => {
        this.$refs['formPaper'].resetFields()
        this.formPaper.id = null
        this.formPaper.verify_url = ''
        this.formPaper.signatory_list = []
      })
    },
    // 纸质合同编辑
    handleEditPaper(row) {
      this.dialogVisiblePaPer = true
      this.$nextTick(() => {
        GetFlowInfo({
          flowid: row.id,
          status: row.status_code
        }).then(res => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content
            this.tableTemplateList = data.template_list || [] // 模板多选
            this.formPaper.name = data.name // 名称
            this.formPaper.id = row.id // 行id
            this.formPaper.attach_urls = data.attach_list.join(',') // 附件上传
            this.formPaper.contract_amout = data.contract_amout // 合同金额
            this.formPaper.expire_time = data.expire_time // 合同到期
            this.formPaper.start_sign_time = data.start_sign_time // 合同起始日期
            this.formPaper.verify_url = data.verify_url // 实名认证url
            this.formPaper.country_type = data.country_type // 境内境外
            // 处理签署方列表和抄送人列表
            const listSignatory = data.signatory_list
            listSignatory.forEach((item, index) => {
              this.$set(item, 'roleName', this.roleNameList[index])
            })
            this.listSignatory = listSignatory
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 上传纸质保存
    handlePaperSave() {
      this.$refs['formPaper'].validate(valid => {
        if (valid) {
          const params = Object.assign({}, this.formPaper)
          params.template_ids = this.tableTemplateList
            .map(item => item.id)
            .join(',')
          params.signatory_list = this.listSignatory
          params.file_type = 2 // 1代表线上，2代表线下
          if (this.tableTemplateList.length <= 0) {
            return this.$message({
              type: 'error',
              message: '请先选择合同模板！'
            })
          }
          if (params.signatory_list.length <= 0) {
            return this.$message({
              type: 'error',
              message: '请先增加签署方！'
            })
          }
          this.$confirm(`确认保存?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              const loading = this.$loading({
                lock: true,
                text: `正在保存中，请稍等...`,
                spinner: 'el-icon-loading',
                background: 'rgba(0, 0, 0, 0.7)'
              })
              SaveFlow(params).then(res => {
                loading.close()
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: `操作成功！`
                  })
                  this.dialogVisiblePaPer = false
                  this.getList()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          return false
        }
      })
    },
    // 上传新增签署
    handleAddSignatory() {
      this.ae = 1
      this.openSignatory = true
    },
    // 关闭模态框
    handleClose(e) {
      this.openSignatory = e
    },
    // todo上传纸质合同签署方新增或者编辑确定
    handleSignComfirmValue(obj) {
      let flag = true // true代表新增，false代表编辑
      // 添加到父列表中去遍历一遍
      this.listSignatory.forEach(item => {
        if (item.roleName == obj.roleName) {
          flag = false
          this.$set(item, 'roleName', obj.roleName)
          this.$set(item, 'id', obj.id)
          this.$set(item, 'name', obj.name)
          this.$set(item, 'idno', obj.idno)
          this.$set(item, 'mobile', obj.mobile)
          this.$set(item, 'email', obj.email)
          this.$set(item, 'remark', obj.description)
          this.$set(item, 'sign_type', obj.signatory_type)
          this.$set(item, 'orgname', obj.org_name)
          this.$set(item, 'orgno', obj.org_no)
          this.$set(item, 'seal', obj.seal)
          this.$set(item, 'legal_idno', obj.legal_idno)
          this.$set(item, 'legal_name', obj.legal_name)
          this.$set(item, 'legal_mobile', obj.legal_mobile)
        }
      })
      if (flag) {
        const len = this.listSignatory.length
        const data = {}
        data.roleName = this.roleNameList[len] // 角色
        data.id = obj.id // id
        data.name = obj.name // name
        data.idno = obj.idno // 身份证号
        data.mobile = obj.mobile
        data.email = obj.email
        data.remark = obj.description
        data.sign_type = obj.signatory_type
        data.orgname = obj.org_name
        data.orgno = obj.org_no
        data.seal = obj.seal
        data.legal_idno = obj.legal_idno // 法人身份证；
        data.legal_name = obj.legal_name // 法人姓名
        data.legal_mobile = obj.legal_mobile // 法人姓名
        this.listSignatory.push(data)
      }
    },
    // 上传签署编辑
    handleEditSignatory(index, row) {
      this.ae = 2
      // 传入当前数据列表
      this.signEditRow = Object.assign({}, row)
      this.openSignatory = true
    },
    // 上传签署删除
    handleDeleteSignatory(index, row) {
      this.listSignatory.splice(index, 1) // 将当前数据进行删除，然后重新排列
      this.listSignatory.forEach((item, index) => {
        this.$set(item, 'roleName', this.roleNameList[index])
      })
    },
    // 选择导出
    handleSelectionChange(item) {
      this.itemRowList = item
    },
    // 点击导出excel
    handleExportExcel() {
      this.exportExcelFlag = true
      ExportContractList(this.listQuery).then(res => {
        this.exportExcelFlag = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击导出合同
    handleExportContract() {
      const list = Object.assign([], this.itemRowList)
      const flow_list = []
      list.forEach(item => {
        flow_list.push(item.id)
      })
      ExportFlowPdf({
        ...this.listQuery,
        flow_list: flow_list
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击关联主合同
    handleAddMain() {
      this.$refs['addRelationContract'].open()
    },
    // 点击查看关联合同
    handleViewRelation() {
      this.$refs['viewRelationContract'].open()
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleCloseDialog(type) {
      if (type) {
        this.$emit('handleCloseDialog', this.itemRowList)
      } else {
        this.$emit('handleCloseDialog')
      }
    }
  }
}
</script>

<style scoped>
.timeLine >>> .el-card__body {
  padding: 0px 20px;
}
.electronicArchives {
  font-size: 16px;
  vertical-align: middle;
  color: #67c23a;
}
.registrationPaper {
  font-size: 16px;
  vertical-align: middle;
  color: #e6a23c;
}
</style>
