import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { FinancialService } from './financial.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OrganizationGuard } from '../common/guards/organization.guard';
import { CreateDueDto, CreateTransactionDto } from './dto/financial.dto';

@Controller('financial')
@UseGuards(JwtAuthGuard, OrganizationGuard)
export class FinancialController {
    constructor(private readonly financialService: FinancialService) { }

    @Post('dues')
    createDue(@Req() req, @Body() dto: CreateDueDto) {
        const orgId = req.headers['x-org-id'];
        // TODO: Verify Role is ADMIN or OWNER (handled in service or specific guard)
        return this.financialService.createDue(orgId, dto);
    }

    @Get('dues/:id/status')
    getDueStatus(@Req() req, @Param('id') dueId: string) {
        const orgId = req.headers['x-org-id'];
        return this.financialService.getDuesStatus(orgId, dueId);
    }

    @Post('transactions')
    createTransaction(@Req() req, @Body() dto: CreateTransactionDto) {
        const orgId = req.headers['x-org-id'];
        return this.financialService.recordTransaction(req.user.sub, orgId, dto);
    }
}
