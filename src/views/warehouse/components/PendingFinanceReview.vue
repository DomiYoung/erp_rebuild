<template>
    <div class="outall" v-loading="loading">
        <div class="box">
            <div class="title">
                <el-row :gutter="20">
                    <el-col :span="5">账户信息明细</el-col> 
                    <el-col :span="19" v-if="new_account.account_no!=='NA'">
                        <el-row :gutter="20">
                            <el-col :span="6">
                                <span class="fz-m">预存款金额：{{amountFormat(new_account.deposit_balance)}}</span>
                            </el-col>
                            <el-col :span="6">
                                <span class="fz-m">授信金额：{{amountFormat(new_account.credit_amount)}}</span>
                            </el-col>
                            <el-col :span="6">
                                <span class="fz-m">冻结金额（待扣）：{{amountFormat(new_account.freezing_amount)}}</span>
                            </el-col>
                            <el-col :span="6">
                                <span class="fz-m">可用余额：{{amountFormat(new_account.balance)}}</span>
                            </el-col>
                        </el-row>
                    </el-col>  
                </el-row> 
            </div>
            <div class="con">
                <p style="margin:0">主体信息</p>
                <div class="basicInfo mt10">
                    <el-row :gutter="20">
                        <el-col :span="6" v-if="new_account.account_no!=='NA'">
                            <div class="tblock">
                                <div class="tleft"><span>账户编号：</span></div>
                                <div class="tright">
                                    <div><span>{{new_account.account_no}}</span></div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('account_name') !== -1 ? 'changeColor' : '']">账户名称：</span></div>
                                <div class="tright">
                                    <div><span :class="[change_list.indexOf('account_name') !== -1 ? 'changeColor' : '']">{{new_account.account_name}}</span></div>
                                    <div v-if="change_list.indexOf('account_name') !== -1" class="olddata">{{old_account.account_name}}</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('biz_customer_name') !== -1 ? 'changeColor' : '']">客户主体：</span></div>
                                <div class="tright">
                                    <div><span :class="[change_list.indexOf('biz_customer_name') !== -1 ? 'changeColor' : '']">{{new_account.biz_customer_name}}</span></div>
                                    <div v-if="change_list.indexOf('biz_customer_name') !== -1" class="olddata">{{old_account.biz_customer_name}}</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('registered_capital') !== -1 ? 'changeColor' : '']">注册资本：</span></div>
                                <div class="tright" v-if="new_account.registered_capital">
                                    <div><span :class="[change_list.indexOf('registered_capital') !== -1 ? 'changeColor' : '']">{{new_account.registered_capital}}</span></div>
                                    <div v-if="change_list.indexOf('registered_capital') !== -1" class="olddata">{{old_account.registered_capital}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                    <el-row :gutter="20" class="mt10">
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('legal_representative_name') !== -1 ? 'changeColor' : '']">法定代表人：</span></div>
                                <div class="tright" v-if="new_account.legal_representative_name">
                                    <div><span :class="[change_list.indexOf('legal_representative_name') !== -1 ? 'changeColor' : '']">{{new_account.legal_representative_name}}</span></div>
                                    <div v-if="change_list.indexOf('legal_representative_name') !== -1" class="olddata">{{old_account.legal_representative_name}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('actual_controller_name') !== -1 ? 'changeColor' : '']">实际控制人：</span></div>
                                <div class="tright" v-if="new_account.actual_controller_name">
                                    <div><span :class="[change_list.indexOf('actual_controller_name') !== -1 ? 'changeColor' : '']">{{new_account.actual_controller_name}}</span></div>
                                    <div v-if="change_list.indexOf('actual_controller_name') !== -1" class="olddata">{{old_account.actual_controller_name}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('payment_account') !== -1 ? 'changeColor' : '']">付款账户：</span></div>
                                <div class="tright" v-if="new_account.payment_account">
                                    <div><span :class="[change_list.indexOf('payment_account') !== -1 ? 'changeColor' : '']">{{new_account.payment_account}}</span></div>
                                    <div v-if="change_list.indexOf('payment_account') !== -1" class="olddata">{{old_account.payment_account}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('account_company_name') !== -1 ? 'changeColor' : '']">收款账户：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('account_company_name') !== -1 ? 'changeColor' : '']">{{new_account.account_company_name}}</span></div>
                                        <div v-if="change_list.indexOf('account_company_name') !== -1" class="olddata">{{old_account.account_company_name}}</div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                    <el-row :gutter="20" class="mt10">
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('contact_person') !== -1 ? 'changeColor' : '']">联系人：</span></div>
                                <div class="tright" v-if="new_account.contact_person">
                                    <div><span :class="[change_list.indexOf('contact_person') !== -1 ? 'changeColor' : '']">{{new_account.contact_person}}</span></div>
                                    <div v-if="change_list.indexOf('contact_person') !== -1" class="olddata">{{old_account.contact_person}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('mobile') !== -1 ? 'changeColor' : '']">联系电话：</span></div>
                                <div class="tright" v-if="new_account.mobile">
                                    <div><span :class="[change_list.indexOf('mobile') !== -1 ? 'changeColor' : '']">{{new_account.mobile}}</span></div>
                                    <div v-if="change_list.indexOf('mobile') !== -1" class="olddata">{{old_account.mobile}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('e_mail') !== -1 ? 'changeColor' : '']">联系电话：</span></div>
                                <div class="tright" v-if="new_account.e_mail">
                                    <div><span :class="[change_list.indexOf('e_mail') !== -1 ? 'changeColor' : '']">{{new_account.e_mail}}</span></div>
                                    <div v-if="change_list.indexOf('e_mail') !== -1" class="olddata">{{old_account.e_mail}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span>结算店铺：</span></div>
                                <div class="tright">
                                    <el-popover
                                        placement="bottom"
                                        width="250"
                                        trigger="click"
                                        >
                                        <div class="checkboxs">
                                            <span v-for="(item,index) in new_account.shop_names_change" :key="index" :class="[item.change === 2 ? 'deleteLine':(item.change === 1 ? 'changeColor':'')]">{{item.name}}</span>
                                        </div>
                                        <span style="text-decoration:underline;color:blue;cursor:pointer;" slot="reference">查看</span>
                                    </el-popover>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                    <el-row :gutter="20" class="mt10">
                       <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('customer_level_name') !== -1 ? 'changeColor' : '']">代发等级：</span></div>
                                <div class="tright" v-if="new_account.customer_level_name">
                                    <div><span :class="[change_list.indexOf('customer_level_name') !== -1 ? 'changeColor' : '']">{{new_account.customer_level_name}}</span></div>
                                    <div v-if="change_list.indexOf('customer_level_name') !== -1" class="olddata">{{old_account.customer_level_name}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                        <el-col :span="6">
                            <div class="tblock">
                                <div class="tleft"><span :class="[change_list.indexOf('customer_level_auto_upgrade_name') !== -1 ? 'changeColor' : '']">升级模式：</span></div>
                                <div class="tright" v-if="new_account.customer_level_auto_upgrade_name">
                                    <div><span :class="[change_list.indexOf('customer_level_auto_upgrade_name') !== -1 ? 'changeColor' : '']">{{new_account.customer_level_auto_upgrade_name}}</span></div>
                                    <div v-if="change_list.indexOf('customer_level_auto_upgrade_name') !== -1" class="olddata">{{old_account.customer_level_auto_upgrade_name}}</div>
                                </div>
                                <div class="tright" v-else>
                                    <div class="noset">未设置</div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                    <div style="margin-top:15px;font-size:14px">
                        <span>关联合同号</span>
                        <el-table class="tableRowClassNameContract" :row-class-name="tableRowClassNameContract" :data="new_account.contract_list" border fit  highlight-current-row style="margin-top:10px;width: 100%;" :height="200" header-cell-class-name="headerstyle">
                            <el-table-column label='合同编号' width="160" prop='contract_no' align="left">
                                <template slot-scope="scope">
                                    <ContractFile :contractNo="scope.row.contract_no" :canEdit="false" />
                                </template>
                            </el-table-column>
                            <el-table-column label='合同名称' width="220" prop='esign_name' align="left">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.esign_name }}</span>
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
                                    <div>
                                        <span v-if="scope.row.contract_amout == 0">框架合同</span>
                                        <span v-else>{{ amountFormat(scope.row.contract_amout)}}</span>
                                    </div>
                                </template>
                            </el-table-column>
                            <el-table-column label='合同有效期' width="170" prop='start_sign_time' align="left">
                                <template slot-scope="scope">
                                    <span>{{ parseTime(scope.row.start_sign_time,'{y}-{m}-{d}')}}</span>
                                    <span>至</span>
                                    <span>{{ parseTime(scope.row.expire_time,'{y}-{m}-{d}')}}</span>
                                </template>
                            </el-table-column>
                            <el-table-column label='合同类型' width="110" prop='country_type' align="center">
                                <template slot-scope="scope">
                                    <div>
                                        <el-tag v-if="scope.row.country_type == 1">境内</el-tag>
                                        <el-tag v-if="scope.row.country_type == 2" type="success">境外</el-tag>
                                        <el-tag v-if="scope.row.country_type == 3" type="warning">补充协议</el-tag>
                                    </div>
                                    <div v-if="scope.row.old_country_type_name" style="text-decoration:line-through;">
                                        {{scope.row.old_country_type_name}}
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
                </div>
                <el-divider></el-divider>
                <div class="settlementInfo">
                    <p style="margin:0">结算信息</p>
                    <div class="mt10">
                        <el-row :gutter="20">
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('clearing_type_name') !== -1 ? 'changeColor' : '']">结算类别：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('clearing_type_name') !== -1 ? 'changeColor' : '']">{{new_account.clearing_type_name}}</span></div>
                                        <div v-if="change_list.indexOf('clearing_type_name') !== -1" class="olddata">{{old_account.clearing_type_name}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('settlement_method_name') !== -1 ? 'changeColor' : '']">结算方式：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('settlement_method_name') !== -1 ? 'changeColor' : '']">{{new_account.settlement_method_name}}</span></div>
                                        <div v-if="change_list.indexOf('settlement_method_name') !== -1" class="olddata">{{old_account.settlement_method_name}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6" v-if="new_account.settlement_method == 1">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('next_month_pay_day') !== -1 ? 'changeColor' : '']">次月还款日：</span></div>
                                    <div class="tright" v-if="new_account.next_month_pay_day">
                                        <div><span :class="[change_list.indexOf('next_month_pay_day') !== -1 ? 'changeColor' : '']">{{new_account.next_month_pay_day}}</span></div>
                                        <div v-if="change_list.indexOf('next_month_pay_day') !== -1" class="olddata">{{old_account.next_month_pay_day}}</div>
                                    </div>
                                    <div class="tright" v-else>
                                        <div class="noset">未设置</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('discount') !== -1 ? 'changeColor' : '']">结算折扣：</span></div>
                                    <div class="tright" v-if="new_account.discount">
                                        <div><span :class="[change_list.indexOf('discount') !== -1 ? 'changeColor' : '']">{{new_account.discount}}</span></div>
                                        <div v-if="change_list.indexOf('discount') !== -1" class="olddata">{{old_account.discount}}</div>
                                    </div>
                                    <div class="tright" v-else>
                                        <div class="noset">未设置</div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                        <el-row :gutter="20" class="mt10">
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('is_withdrawal') !== -1 ? 'changeColor' : '']">允许提现：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('is_withdrawal') !== -1 ? 'changeColor' : '']">{{new_account.is_withdrawal === 1 ? '是' : '否'}}</span></div>
                                        <div v-if="change_list.indexOf('is_withdrawal') !== -1" class="olddata">{{old_account.is_withdrawal === 1 ? '是' : '否'}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6" v-if="new_account.is_withdrawal === 1">
                                <!-- 最多可提现金额(1-100%) -->
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('withdrawal_amount_proportion') !== -1 ? 'changeColor' : '']">最多可提现金额(1-100%)：</span></div>
                                    <div class="tright" v-if="new_account.withdrawal_amount_proportion">
                                        <div><span :class="[change_list.indexOf('withdrawal_amount_proportion') !== -1 ? 'changeColor' : '']">{{new_account.withdrawal_amount_proportion}}</span></div>
                                        <div v-if="change_list.indexOf('withdrawal_amount_proportion') !== -1" class="olddata">{{old_account.withdrawal_amount_proportion}}</div>
                                    </div>
                                    <div class="tright" v-else>
                                        <div class="noset">未设置</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <!-- 余额预警金额： -->
                                <div class="tblock">
                                    <div class="tleft"><span :class="[(change_list.indexOf('alert_type') !== -1 || change_list.indexOf('alert_amount') !== -1 || change_list.indexOf('alert_sales_days') !== -1) ? 'changeColor' : '']">余额预警金额：</span></div>
                                    <div class="tright">
                                        <div class="disFlex" v-if="new_account.alert_type==='1'">
                                            <div style="margin-right:10px;">
                                                <div :class="[change_list.indexOf('alert_type') !== -1 ? 'changeColor' : '']">以销量天数预警</div>
                                                <div v-if="change_list.indexOf('alert_type') !== -1" class="olddata">{{old_account.alert_type === '1' ? '以销量天数预警' : '以设定金额预警'}}</div>
                                            </div>
                                            <div>
                                                <div :class="[change_list.indexOf('alert_sales_days') !== -1 ? 'changeColor' : '']">{{new_account.alert_sales_days}}</div>
                                                <div v-if="change_list.indexOf('alert_sales_days') !== -1" class="olddata">{{old_account.alert_sales_days}}</div>
                                            </div>
                                        </div>
                                        <div class="disFlex" v-else>
                                            <div style="margin-right:10px;">
                                                <div :class="[change_list.indexOf('alert_type') !== -1 ? 'changeColor' : '']">以设定金额预警</div>
                                                <div v-if="change_list.indexOf('alert_type') !== -1" class="olddata">{{old_account.alert_type === '1' ? '以销量天数预警' : '以设定金额预警'}}</div>
                                            </div>
                                            <div>
                                                <div :class="[change_list.indexOf('alert_amount') !== -1 ? 'changeColor' : '']">{{new_account.alert_amount}}</div>
                                                <div v-if="change_list.indexOf('alert_amount') !== -1" class="olddata">{{old_account.alert_amount}}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span>预警通知人员：</span></div>
                                    <div class="tright">
                                       <el-popover
                                        placement="bottom"
                                        width="250"
                                        trigger="click"
                                        >
                                        <div class="checkboxs">
                                            <span v-for="(item,index) in new_account.alert_users_change" :key="index" :class="[item.change === 2 ? 'deleteLine':(item.change === 1 ? 'changeColor':'')]">{{item.name}}</span>
                                        </div>
                                        <span style="text-decoration:underline;color:blue;cursor:pointer;" slot="reference">查看</span>
                                    </el-popover>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                </div>
                <el-divider></el-divider>
                <div class="billInfo">
                    <p style="margin:0;">开票信息</p>
                    <div class="mt10">
                        <el-row :gutter="20">
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('invoice_type_name') !== -1 ? 'changeColor' : '']">开票信息：</span></div>
                                    <div class="tright" v-if="new_account.invoice_type_name">
                                        <div><span :class="[change_list.indexOf('invoice_type_name') !== -1 ? 'changeColor' : '']">{{new_account.invoice_type_name}}</span></div>
                                        <div v-if="change_list.indexOf('invoice_type_name') !== -1" class="olddata">{{old_account.invoice_type_name}}</div>
                                    </div>
                                    <div class="tright" v-else>
                                        <div class="noset">未设置</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('invoice_ratio') !== -1 ? 'changeColor' : '']">开票税率：</span></div>
                                    <div class="tright" v-if="new_account.invoice_ratio">
                                        <div><span :class="[change_list.indexOf('invoice_ratio') !== -1 ? 'changeColor' : '']">{{new_account.invoice_ratio}}</span></div>
                                        <div v-if="change_list.indexOf('invoice_ratio') !== -1" class="olddata">{{old_account.invoice_ratio}}</div>
                                    </div>
                                    <div class="tright" v-else>
                                        <div class="noset">未设置</div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                </div>
                <el-divider></el-divider>
                <div class="warehouseInfo">
                    <p style="margin:0;">仓库信息</p>
                    <div class="mt10">
                        <el-row :gutter="20"> 
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('independent_warehouse_name') !== -1 ? 'changeColor' : '']">是否独立仓：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('independent_warehouse_name') !== -1 ? 'changeColor' : '']">{{new_account.independent_warehouse_name}}</span></div>
                                        <div v-if="change_list.indexOf('independent_warehouse_name') !== -1" class="olddata">{{old_account.independent_warehouse_name}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6" v-if="new_account.is_independent_warehouse > 0">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('is_frozen') !== -1 ? 'changeColor' : '']">是否冻结在库金额【仅适用独立仓】：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('is_frozen') !== -1 ? 'changeColor' : '']">{{new_account.is_frozen === 1 ? '是' : '否'}}</span></div>
                                        <div v-if="change_list.indexOf('is_frozen') !== -1" class="olddata">{{old_account.is_frozen === 1 ? '是' : '否'}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6" v-if="new_account.is_independent_warehouse > 0">
                                <!-- 开启智能调拨： -->
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('allow_intelligent_allocation') !== -1 ? 'changeColor' : '']">开启智能调拨：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('allow_intelligent_allocation') !== -1 ? 'changeColor' : '']">{{new_account.allow_intelligent_allocation === 1 ? '是' : '否'}}</span></div>
                                        <div v-if="change_list.indexOf('allow_intelligent_allocation') !== -1" class="olddata">{{old_account.allow_intelligent_allocation === 1 ? '是' : '否'}}</div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                        <el-row :gutter="20" class="mt10" v-if="new_account.is_independent_warehouse > 0 && new_account.allow_intelligent_allocation == 1"> 
                            <!-- 调拨数量(调拨够几天销量)： -->
                            <el-col :span="6">
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('allocation_sales_days') !== -1 ? 'changeColor' : '']">调拨数量(调拨够几天销量)：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('allocation_sales_days') !== -1 ? 'changeColor' : '']">{{new_account.allocation_sales_days}}</span></div>
                                        <div v-if="change_list.indexOf('allocation_sales_days') !== -1" class="olddata">{{old_account.allocation_sales_days}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                               <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('allocation_min_quantity') !== -1 ? 'changeColor' : '']">最小数量(低于几天销量开始调拨)：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('allocation_min_quantity') !== -1 ? 'changeColor' : '']">{{new_account.allocation_min_quantity}}</span></div>
                                        <div v-if="change_list.indexOf('allocation_min_quantity') !== -1" class="olddata">{{old_account.allocation_min_quantity}}</div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                        <el-row :gutter="20" class="mt10" v-if="new_account.is_independent_warehouse > 0"> 
                            <el-col :span="6">
                                <!-- 采购调拨结算价： -->
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('allocate_price_type_name') !== -1 ? 'changeColor' : '']">采购调拨结算价：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('allocate_price_type_name') !== -1 ? 'changeColor' : '']">{{new_account.allocate_price_type_name}}</span></div>
                                        <div v-if="change_list.indexOf('allocate_price_type_name') !== -1" class="olddata">{{old_account.allocate_price_type_name}}</div>
                                    </div>
                                </div>
                            </el-col>
                            <el-col :span="6">
                                <!-- 佣金比例(%)： -->
                                <div class="tblock">
                                    <div class="tleft"><span :class="[change_list.indexOf('commission_rate') !== -1 ? 'changeColor' : '']">佣金比例(%)：</span></div>
                                    <div class="tright">
                                        <div><span :class="[change_list.indexOf('commission_rate') !== -1 ? 'changeColor' : '']">{{new_account.commission_rate}}%</span></div>
                                        <div v-if="change_list.indexOf('commission_rate') !== -1" class="olddata">{{old_account.commission_rate}}%</div>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                        <!-- 独立仓表格 -->
                        <el-table v-if="new_account.is_independent_warehouse > 0" class="tableRowClassNameWarehouse" :row-class-name="tableRowClassNameWarehouse" :data="new_account.indi_warehouse_list" border fit  highlight-current-row style="margin-top:10px;width: 100%;" :height="200" header-cell-class-name="headerstyle"> 
                            <el-table-column label='调拨仓' prop='allocate_warehouse_name' align="left">
                                <template slot-scope="scope">
                                    <div v-if="scope.row.allocate_warehouse_name">{{scope.row.allocate_warehouse_name}}</div>
                                    <div v-if="scope.row.old_allocate_warehouse_name" style="text-decoration:line-through;">{{scope.row.old_allocate_warehouse_name}}</div>
                                </template>
                            </el-table-column>
                            <el-table-column label='独立仓' prop='independent_warehouse_name' align="left">
                                <template slot-scope="scope">
                                    <div v-if="scope.row.independent_warehouse_name">{{scope.row.independent_warehouse_name}}</div>
                                    <div v-if="scope.row.old_independent_warehouse_name" style="text-decoration:line-through;">{{scope.row.old_independent_warehouse_name}}</div>
                                </template>
                            </el-table-column>
                            <el-table-column label='是否可指定价格' prop='is_set_price' align="left">
                                <template slot-scope="scope">
                                    <div v-if="scope.row.is_set_price !== -1">{{scope.row.is_set_price === 1 ? '是' : '否'}}</div>
                                    <div v-if="scope.row.old_is_set_price !== -1" style="text-decoration:line-through;">{{scope.row.old_is_set_price ? '是' : '否'}}</div>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                </div>
                <div class="updateRemark" v-if="new_account.account_no!=='NA'">
                    <el-divider></el-divider>
                    <p style="margin:0">修改备注</p>
                    <div class="mt10">
                        <el-row :gutter="20" v-if="new_account.upload_change_voucher_url">
                            <el-col :span="12">
                                <div class="tblock">
                                    <div class="tleft"><span>变更凭证：</span></div>
                                    <div class="tright">
                                        <el-button type="primary" @click="dialogFormVisible = true">查看变更主体、合同凭证</el-button>
                                    </div>
                                </div>
                            </el-col>
                        </el-row> 
                        <el-row :gutter="20" class="mt10">
                            <el-col :span="12">
                                <div class="tblock">
                                    <div class="tleft"><span>备注说明：</span></div>
                                    <div class="tright">
                                        <el-input disabled v-trim v-model="new_account.business_confirm_memo" :rows="3" style="width:100%" type="textarea"></el-input>
                                    </div>
                                </div>
                            </el-col>
                        </el-row>
                    </div>
                </div>
                <!-- 注释 -->
                <div v-if="new_account.account_no!=='NA'" class="noteText">注：先数据下方以“——”删除线表示的是删除的修改信息，高亮显示表示变更的信息，“未设置”为初始未填写信息。</div>
            </div>
        </div>
        <!-- 审核及返回 -->
        <div class="detail_bottom">
            <el-col :span="24" class="pd20_0 flex_center_center">
                <Back :t="$route.query.t" :link="activeName" />
                <el-button type="primary" style="margin: 0 0 0 30px;" @click="handleAuditOpen">审核</el-button>
            </el-col>
        </div>
        <!-- 查看变更凭证 -->
        <el-dialog title="查看" :visible.sync="dialogFormVisible" :append-to-body="true" width="700px">
            <div class="dia-content">
                <UploadFile :files="new_account.upload_change_voucher_url" :acceptedFiles="'.jpg,.gif,.png,.pdf'" :maxFiles="100" :disabled="true" :isAllow="false"></UploadFile>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">关闭</el-button>
            </div>
        </el-dialog>
        <!-- 审核的模态框 -->
        <el-dialog title="审核" :close-on-click-modal="false" :visible.sync="dialogVisibleCheck" width="700px" :append-to-body="true">
            <el-form class="ruleFormCheck" :model="formCheck" ref="formCheck" label-position="right" label-width="110px">
                <el-form-item label="审核" prop="audit_status" :rules="[{ required: true, message: '请选择审核状态', trigger: 'change' }]">
                    <el-radio-group v-trim v-model="formCheck.audit_status" @change="handleChangeAudit">
                        <el-radio :label="0">审核通过</el-radio>
                        <el-radio :label="1">审核驳回</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="备注" prop="finance_confirm_memo" :rules="formCheck.audit_status === 1 ? [{ required: true, message: '请输入备注', trigger: 'blur' }] : []">
                    <el-input type="textarea" :rows="3" placeholder="请输入备注" v-trim v-model="formCheck.finance_confirm_memo" style="width:90%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisibleCheck = false">取 消</el-button>
                <el-button type="primary" @click="handleSaveCheck">确 定</el-button>
            </span>
        </el-dialog>

    </div>
</template>

<script>
import { 
    GetComparedDetail, // 获取详情接口
    FinancialAuditByAccountId, // 财务审核确定
} from "@/api/account";
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
import ContractFile from "@/components/ContractFile";
import Back from "@/components/Back";
import { parseTime, amountFormat } from "@/utils/index";
export default {
    name:'PendingFinanceReview',
    directives: { waves },
    components:{
      Back,
      UploadFile,
      ContractFile
    },
    data(){
        return {
            loading:false,
            activeName:this.$route.query.activeName,
            role: ["甲方", "乙方", "丙方", "丁方"],
            new_account:{
                contract_list:[], // 合同列表
                indi_warehouse_list:[] // 仓库列表
            }, // 最新的数据
            old_account:{},// 老数据
            change_list:[], // 判断是否改变过 
            dialogFormVisible:false, // 查看变更凭证
            dialogVisibleCheck:false, // 审核
            formCheck:{
                audit_status:0, // 0通过，1不通过
                finance_confirm_memo:'', // 业务审核备注
            }, // 审核
        }
    },
    mounted(){
        this.getDetail(); 
    },
    methods:{
        parseTime,
        amountFormat,
        // 获取财务审核详情
        getDetail(){
            this.loading = true;
            GetComparedDetail({
                id:this.$route.query.id
            }).then(res => {
                this.loading = false;
                if(res.data.res_status_code == 0){
                    this.new_account = res.data.res_content.new_account;
                    this.old_account = res.data.res_content.old_account ? res.data.res_content.old_account : {};
                    this.change_list = res.data.res_content.change_list ? res.data.res_content.change_list : [];
                }else{
                    this.$message({
                        type:'error',
                        message:res.data.res_message
                    })
                }
            })
        },
        //点击审核
        handleAuditOpen(){
            this.dialogVisibleCheck = true;
            this.$nextTick(() => {
                this.$refs['formCheck'].resetFields();
            })
        },
        //保存
        handleSaveCheck(){
            this.$refs['formCheck'].validate((valid) => {
                if (valid) {
                    const loading = this.$loading({
                        lock: true,
                        text: '处理中...',
                        spinner: 'el-icon-loading',
                        background: 'rgba(0, 0, 0, 0.7)'
                    });
                    FinancialAuditByAccountId({
                        id:this.$route.query.id,
                        audit_status:this.formCheck.audit_status,
                        finance_confirm_memo:this.formCheck.finance_confirm_memo,
                        status:this.new_account.status
                    }).then(res => {
                        loading.close();
                        if(res.data.res_status_code == 0){
                                this.$message({
                                type:'success',
                                message:'操作成功'
                            })
                            this.dialogVisibleCheck = false;
                            // 返回列表
                            this.$store.dispatch("delView", this.$route);
                            this.$router.push({
                                name: this.activeName,
                                query: {
                                    t: +new Date(),
                                }
                            });
                        }else{
                            this.$message({
                                type:'error',
                                message:res.data.res_message
                            })
                        }
                    })
                } else {
                    return false;
                }
            });
        },
        // 审核类型切换
        handleChangeAudit(){
            this.$refs['formCheck'].clearValidate();
        },
        // 关联合同标记颜色
        tableRowClassNameContract({row, rowIndex}){
            if(row.change){
                return 'active-row'
            }else{
                return ''
            }
        },
        // 仓库关联的标记颜色
        tableRowClassNameWarehouse({row, rowIndex}){
            if(row.change){
                return 'active-row'
            }else{
                return ''
            }
        }
    }
}
</script>


<style lang="scss" scoped>
.disFlex{
    display: flex;
    align-items: stretch;
}
.outall{
    padding:20px 20px 70px 20px;
}
.tblock{
    font-size:14px;
    .noset{
        color:#B8741A;
    }
    .changeColor{
        background: #b4fdfd;
    }
    display: flex;
    .tleft{
        width:130px;
        text-align: right;
    }
    .tright{
        flex:1;
        margin-left:10px;
        .olddata{
            margin-top:5px;
            color:#7f7f7f;
            text-decoration:line-through; 
        }
    }
}
.checkboxs{
    border:1px solid #ebebeb;
    span{
        display: inline-block;
        margin:5px;
    }
    .deleteLine{
        text-decoration:line-through; 
    }
    .changeColor{
        background: #b4fdfd;
    }
}
.box{
    width:1440px;
    margin:0 auto;
    border:1px solid #ebebeb;
    padding-bottom: 20px;
    .title{
        padding:15px 20px;
        border-bottom:1px solid #ebebeb;
    }
    .con{
        padding:20px;
    }
}
.mt10{
    margin-top:10px;
}   
.noteText{
    color:red;
    margin-top:20px;
    font-size:14px;
}
/deep/ .tableRowClassNameContract .active-row {
    background: #b4fdfd;
}
/deep/ .tableRowClassNameWarehouse .active-row {
    background: #b4fdfd;
}
</style>