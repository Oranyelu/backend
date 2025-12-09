import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/organization.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('organizations')
@UseGuards(JwtAuthGuard)
export class OrganizationController {
    constructor(private readonly organizationService: OrganizationService) { }

    @Post()
    create(@Req() req, @Body() dto: CreateOrganizationDto) {
        return this.organizationService.create(req.user.sub, dto);
    }

    @Get('my')
    findAll(@Req() req) {
        return this.organizationService.findAllForUser(req.user.sub);
    }
}
